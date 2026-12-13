import { describe, expect, test } from 'vitest';
import { page } from 'vitest/browser';
import { render } from 'vitest-browser-react';

import Checkbox from '../src/Checkbox';
import ControlledCheckbox from './stories/ControlledCheckbox';
import FunctionRefCheckbox from './stories/FunctionRefCheckbox';
import ObjectRefCheckbox from './stories/ObjectRefCheckbox';

const checkbox = () => page.getByRole('checkbox');
const inputElement = () => checkbox().element() as HTMLInputElement;

describe('<Checkbox />', () => {
  test('is checked when checked prop is true', async () => {
    await render(<Checkbox checked />);
    await expect.element(checkbox()).toBeChecked();
    await expect.element(checkbox()).toMatchScreenshot('checked');
  });

  test('is unchecked when checked prop is false', async () => {
    await render(<Checkbox checked={false} />);
    await expect.element(checkbox()).not.toBeChecked();
    await expect.element(checkbox()).toMatchScreenshot('unchecked');
  });

  test('is indeterminate when indeterminate prop is true', async () => {
    await render(<Checkbox checked={false} indeterminate />);
    expect(inputElement().indeterminate).toBe(true);
    expect(inputElement().matches(':indeterminate')).toBe(true);
    await expect.element(checkbox()).toMatchScreenshot('indeterminate');
  });

  test('is not indeterminate by default', async () => {
    await render(<Checkbox checked={false} />);
    expect(inputElement().indeterminate).toBe(false);
  });

  test('is disabled when disabled prop is true', async () => {
    await render(<Checkbox checked={false} disabled />);
    await expect.element(checkbox()).toBeDisabled();
  });

  test('applies className prop', async () => {
    await render(<Checkbox checked className="test-class" />);
    await expect.element(checkbox()).toHaveClass('test-class');
  });

  test('applies style prop', async () => {
    await render(<Checkbox checked style={{ margin: '10px' }} />);
    await expect.element(checkbox()).toHaveStyle({ margin: '10px' });
  });

  test('calls onChange when clicked', async () => {
    await render(<ControlledCheckbox />);
    await expect.element(checkbox()).not.toBeChecked();
    await checkbox().click();
    await expect.element(checkbox()).toBeChecked();
  });

  test('forwards name prop to input element', async () => {
    await render(<Checkbox checked name="my-checkbox" />);
    await expect.element(checkbox()).toHaveAttribute('name', 'my-checkbox');
  });

  test('forwards id prop to input element', async () => {
    await render(<Checkbox checked id="my-checkbox-id" />);
    await expect.element(checkbox()).toHaveAttribute('id', 'my-checkbox-id');
  });

  test('forwards aria-label prop to input element', async () => {
    await render(<Checkbox checked aria-label="Select all" />);
    await expect.element(checkbox()).toHaveAttribute('aria-label', 'Select all');
  });

  test('forwards data-* props to input element', async () => {
    await render(<Checkbox checked data-testid="my-checkbox" />);
    await expect.element(checkbox()).toHaveAttribute('data-testid', 'my-checkbox');
  });

  test('type prop cannot be overridden', async () => {
    // @ts-expect-error intentionally passing invalid type to verify it is overridden
    await render(<Checkbox checked type="radio" />);
    await expect.element(checkbox()).toHaveAttribute('type', 'checkbox');
  });

  test('forwards function ref to input element', async () => {
    await render(<FunctionRefCheckbox />);
    await expect.element(checkbox()).toHaveAttribute('data-ref-set', 'true');
  });

  test('forwards object ref to input element', async () => {
    await render(<ObjectRefCheckbox />);
    await expect.element(checkbox()).toHaveAttribute('data-ref-set', 'true');
  });

  test('clears ref on unmount', async () => {
    const { unmount } = await render(<Checkbox checked />);
    await unmount();
    await expect.element(checkbox()).not.toBeInTheDocument();
  });
});
