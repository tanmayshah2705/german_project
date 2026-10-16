// @vitest-environment jsdom
/**
 * Regression tests for the independent-control defect.
 *
 * The defect class: two separate controls ended up bound to a single value, so
 * choosing an option in one dropdown silently changed an unrelated dropdown,
 * and a control could keep showing a value that another source of truth (the
 * URL) no longer agreed with.
 *
 * These tests render the real pages and drive the real controls.
 */
import { describe, expect, it, beforeEach } from 'vitest';
import { act, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import type { NavigateFunction } from 'react-router-dom';
import { LanguageProvider } from '../contexts/LanguageContext';
import { ProgressProvider } from '../contexts/ProgressContext';
import { resetServiceCache } from '../services/progressService';
import { VocabularyPage } from './VocabularyPage';
import { ComparePage } from './ComparePage';
import { ActivityPage } from './ActivityPage';
import { activities } from '../data/activities';
import { categories } from '../data/categories';

/** Captures the live URL so tests can assert what the controls wrote. */
const probe = { navigate: null as NavigateFunction | null, search: '' };

function RouterProbe() {
  probe.navigate = useNavigate();
  probe.search = useLocation().search;
  return null;
}

function renderPage(path: string) {
  render(
    <MemoryRouter initialEntries={[path]}>
      <LanguageProvider>
        <ProgressProvider>
          <RouterProbe />
          <Routes>
            <Route path="/vocabulary" element={<VocabularyPage />} />
            <Route path="/compare" element={<ComparePage />} />
            <Route path="/activities/:category" element={<ActivityPage />} />
          </Routes>
        </ProgressProvider>
      </LanguageProvider>
    </MemoryRouter>,
  );
}

async function navigateTo(path: string) {
  await act(async () => {
    await probe.navigate!(path);
  });
}

async function clickLink(href: string, user: ReturnType<typeof userEvent.setup>) {
  const link = screen.getAllByRole('link').find((anchor) => anchor.getAttribute('href') === href);
  expect(link, `link ${href} should be on the page`).toBeDefined();
  await user.click(link!);
}

beforeEach(() => {
  resetServiceCache();
  window.localStorage.clear();
  probe.navigate = null;
  probe.search = '';
});

describe('independent controls', () => {
  it('renders two dropdowns that hold independent values', async () => {
    const user = userEvent.setup();
    renderPage('/vocabulary');

    const learnedSelect = screen.getByLabelText('Nach Lernstand filtern');
    const categorySelect = screen.getByLabelText('Nach Kategorie filtern');

    // Distinct DOM ids: two controls can never collide on one binding.
    expect(learnedSelect.id).not.toBe(categorySelect.id);

    await user.selectOptions(learnedSelect, 'learned');
    expect(learnedSelect).toHaveValue('learned');
    expect(categorySelect).toHaveValue('all');

    await user.selectOptions(categorySelect, 'work');
    expect(categorySelect).toHaveValue('work');
    // The first dropdown must not have moved.
    expect(learnedSelect).toHaveValue('learned');

    await user.selectOptions(learnedSelect, 'unlearned');
    expect(learnedSelect).toHaveValue('unlearned');
    expect(categorySelect).toHaveValue('work');
  });

  it('keeps a third independent control (search text) untouched by the dropdowns', async () => {
    const user = userEvent.setup();
    renderPage('/vocabulary');

    const search = screen.getByPlaceholderText('Deutsches oder englisches Wort suchen …');
    await user.type(search, 'Brot');

    const learnedSelect = screen.getByLabelText('Nach Lernstand filtern');
    const categorySelect = screen.getByLabelText('Nach Kategorie filtern');
    await user.selectOptions(learnedSelect, 'learned');

    expect(search).toHaveValue('Brot');
    expect(categorySelect).toHaveValue('all');
    expect(learnedSelect).toHaveValue('learned');

    await user.selectOptions(categorySelect, 'food');
    expect(search).toHaveValue('Brot');
    expect(learnedSelect).toHaveValue('learned');
  });

  it('writes only its own value to the URL', async () => {
    const user = userEvent.setup();
    renderPage('/vocabulary');

    await user.selectOptions(screen.getByLabelText('Nach Lernstand filtern'), 'learned');
    await user.selectOptions(screen.getByLabelText('Nach Kategorie filtern'), 'festivals');

    // Only the category is addressable state, so only it appears in the URL.
    expect(probe.search).toBe('?category=festivals');
  });

  it('derives the control value from the URL instead of keeping a stale copy', async () => {
    renderPage('/vocabulary?category=education');
    expect(screen.getByLabelText('Nach Kategorie filtern')).toHaveValue('education');

    // Navigating while the page stays mounted still updates the control.
    await navigateTo('/vocabulary?category=work');
    expect(screen.getByLabelText('Nach Kategorie filtern')).toHaveValue('work');

    await navigateTo('/vocabulary');
    expect(screen.getByLabelText('Nach Kategorie filtern')).toHaveValue('all');
  });

  it('prefills the search box from the URL without disturbing the dropdowns', () => {
    renderPage('/vocabulary?q=Brot');
    expect(screen.getByPlaceholderText('Deutsches oder englisches Wort suchen …')).toHaveValue('Brot');
    expect(screen.getByLabelText('Nach Kategorie filtern')).toHaveValue('all');
    expect(screen.getByLabelText('Nach Lernstand filtern')).toHaveValue('all');
  });
});

describe('category picker (intentionally mutually exclusive group)', () => {
  it('keeps exactly one category selected at a time', async () => {
    const user = userEvent.setup();
    renderPage('/compare');

    const group = screen.getByRole('group', { name: 'Vergleichen' });
    const buttons = within(group).getAllByRole('button');
    expect(buttons).toHaveLength(categories.length);

    const pressed = () => buttons.filter((button) => button.getAttribute('aria-pressed') === 'true');
    expect(pressed()).toHaveLength(1);

    await user.click(buttons[1]);
    expect(pressed()).toHaveLength(1);
    expect(pressed()[0]).toBe(buttons[1]);
    expect(buttons[0].getAttribute('aria-pressed')).toBe('false');
  });

  it('follows the URL when the category parameter changes without unmounting', async () => {
    const user = userEvent.setup();
    renderPage('/compare?category=food');
    const pressedLabel = () =>
      screen
        .getByRole('group', { name: 'Vergleichen' })
        .querySelector('[aria-pressed="true"]')?.textContent;

    expect(pressedLabel()).toContain('Essen und Essgewohnheiten');

    await navigateTo('/compare?category=work');
    expect(pressedLabel()).toContain('Arbeitskultur');

    const group = screen.getByRole('group', { name: 'Vergleichen' });
    await user.click(within(group).getByRole('button', { name: /Familie/ }));
    expect(probe.search).toBe('?category=family');
    expect(pressedLabel()).toContain('Familie');
  });
});

describe('matching activity controls', () => {
  const matchingActivity = activities.find((activity) => activity.content.kind === 'matching');

  function rowControls(activityId: string) {
    return document.querySelectorAll(
      `[data-control^="${activityId}-match-row-"]`,
    ) as NodeListOf<HTMLSelectElement>;
  }

  it('gives every row its own independent dropdown', async () => {
    expect(matchingActivity).toBeDefined();
    const activity = matchingActivity!;
    const user = userEvent.setup();
    renderPage(`/activities/${activity.category}?id=${activity.id}`);

    const rows = rowControls(activity.id);
    expect(rows.length).toBeGreaterThan(1);

    await user.selectOptions(rows[0], '1');
    expect(rows[0]).toHaveValue('1');
    expect(rows[1]).toHaveValue('');
  });

  it('accepts the same option in two rows without merging the rows', async () => {
    expect(matchingActivity).toBeDefined();
    const activity = matchingActivity!;
    const user = userEvent.setup();
    renderPage(`/activities/${activity.category}?id=${activity.id}`);

    const rows = rowControls(activity.id);
    await user.selectOptions(rows[0], '1');
    await user.selectOptions(rows[1], '1');

    expect(rows[0]).toHaveValue('1');
    expect(rows[1]).toHaveValue('1');
  });

  it('names every row control after its own row', () => {
    expect(matchingActivity).toBeDefined();
    const activity = matchingActivity!;
    renderPage(`/activities/${activity.category}?id=${activity.id}`);

    const rows = rowControls(activity.id);
    const ids = new Set(Array.from(rows).map((row) => row.id));
    expect(ids.size).toBe(rows.length);
  });
});

describe('activity answer state', () => {
  it('does not leak answers from one activity into the next', async () => {
    // A category with at least two activities lets us move between them on the
    // same route — which is exactly where the shared state used to survive.
    const category = categories
      .map((entry) => entry.id)
      .find((id) => activities.filter((activity) => activity.category === id).length > 1);
    expect(category).toBeDefined();

    const inCategory = activities.filter((activity) => activity.category === category);
    const [first, second] = inCategory;
    const user = userEvent.setup();
    renderPage(`/activities/${category}?id=${first.id}`);

    // Answer the first activity, whichever interaction type it uses.
    const typed = screen.queryAllByRole('textbox');
    const rows = document.querySelectorAll(
      `[data-control^="${first.id}-match-row-"]`,
    ) as NodeListOf<HTMLSelectElement>;
    if (rows.length > 0) {
      await user.selectOptions(rows[0], '1');
      await user.selectOptions(rows[1] ?? rows[0], '2');
      await user.click(screen.getByRole('button', { name: 'Prüfen' }));
    } else if (typed.length > 0) {
      await user.type(typed[0], 'etwas');
      await user.click(screen.getByRole('button', { name: 'Prüfen' }));
    } else {
      await user.click(screen.getAllByRole('button', { pressed: false })[0]);
      await user.click(screen.getByRole('button', { name: 'Prüfen' }));
    }
    expect(screen.getByRole('status')).toBeInTheDocument();

    await clickLink(`/activities/${category}?id=${second.id}`, user);

    // The second activity starts clean.
    expect(screen.queryByRole('status')).not.toBeInTheDocument();
    const nextInputs = screen.queryAllByRole('textbox');
    if (nextInputs.length > 0) expect(nextInputs[0]).toHaveValue('');
    const nextRows = document.querySelectorAll(
      `[data-control^="${second.id}-match-row-"]`,
    ) as NodeListOf<HTMLSelectElement>;
    nextRows.forEach((row) => expect(row).toHaveValue(''));
  });
});
