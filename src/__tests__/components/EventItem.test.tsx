import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import { EventItem } from '../../components/EventItem';

jest.mock('@expo/vector-icons', () => {
  const React = require('react');
  const { Text } = require('react-native');
  return {
    Ionicons: ({ name }: { name: string }) => React.createElement(Text, null, name),
  };
});

const baseItem = {
  id: '1',
  title: 'Reunión con equipo',
  date: '2026-07-15',
  description: 'Revisar sprint',
  time: '10:00',
};

describe('EventItem', () => {
  it('renderiza el título y la fecha del evento', async () => {
    const view = await render(
      <EventItem item={baseItem} onDelete={jest.fn()} />
    );

    expect(view.getByText('Reunión con equipo')).toBeTruthy();
    expect(view.getByText('2026-07-15 · 10:00')).toBeTruthy();
  });

  it('llama a onDelete con el id cuando se presiona eliminar', async () => {
    const onDelete = jest.fn();
    const view = await render(
      <EventItem item={baseItem} onDelete={onDelete} />
    );

    fireEvent.press(view.getByText('trash-outline'));
    expect(onDelete).toHaveBeenCalledWith('1');
  });

  it('muestra la descripción cuando está presente', async () => {
    const view = await render(
      <EventItem item={baseItem} onDelete={jest.fn()} />
    );

    expect(view.getByText('Revisar sprint')).toBeTruthy();
  });

  it('muestra el contacto cuando está presente', async () => {
    const itemWithContact = {
      ...baseItem,
      contactName: 'María García',
      contactPhone: '+5491112345678',
    };
    const view = await render(
      <EventItem item={itemWithContact} onDelete={jest.fn()} />
    );

    expect(view.getByText(/María García/)).toBeTruthy();
  });

  it('llama a onPress cuando se presiona la tarjeta', async () => {
    const onPress = jest.fn();
    const view = await render(
      <EventItem item={baseItem} onDelete={jest.fn()} onPress={onPress} />
    );

    fireEvent.press(view.getByText('Reunión con equipo'));
    expect(onPress).toHaveBeenCalledWith(baseItem);
  });

  it('muestra el ícono de calendario sincronizado', async () => {
    const itemWithCalendar = { ...baseItem, calendarEventId: 'cal-123' };
    const view = await render(
      <EventItem item={itemWithCalendar} onDelete={jest.fn()} />
    );

    expect(view.getByText('calendar')).toBeTruthy();
  });
});
