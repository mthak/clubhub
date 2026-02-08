declare module 'react-native-calendar-picker' {
  import { Component } from 'react';

  export interface CalendarPickerProps {
    onDateChange?: (date: Date, type?: string) => void;
    selectedStartDate?: Date | null;
    selectedEndDate?: Date | null;
    selectedDayColor?: string;
    selectedDayTextColor?: string;
    todayTextStyle?: object;
    allowRangeSelection?: boolean;
    minDate?: Date;
    maxDate?: Date;
  }

  export default class CalendarPicker extends Component<CalendarPickerProps> {}
}
