import * as React from 'react';
import {render, screen} from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import {expect, it} from '@jest/globals';
import CheckboxWithLabel from '../CheckboxWithLabel';

it('CheckboxWithLabel changes the text after click', async () => {
  render(
    <CheckboxWithLabel
      labelRef={React.createRef()}
      inputRef={React.createRef()}
      labelOn="On"
      labelOff="Off"
    />,
  );

  expect(screen.getByText('Off')).toBeTruthy();

  await userEvent.click(screen.getByRole('checkbox'));

  expect(screen.getByText('On')).toBeTruthy();
});
