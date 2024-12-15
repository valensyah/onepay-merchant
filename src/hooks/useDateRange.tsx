import React, { useContext, useState, ReactNode } from 'react';
import moment from 'moment';

interface DateRangeContextType {
  range_date: Date[];
  setRangeDate: (dates: Date[]) => void;
}

const DateRangeContext = React.createContext<DateRangeContextType | undefined>(undefined);

export function DateRangeProvider({ children }: { children: ReactNode }) {
  const [range_date, setRangeDate] = useState<Date[]>([
    moment().startOf('month').toDate(),
    moment().endOf('month').toDate(),
  ]);

  const updateRangeDate = (dates: Date[]) => {
    console.log('Updating range_date:', dates);
    setRangeDate(dates);
  };

  return (
    <DateRangeContext.Provider value={{ range_date, setRangeDate: updateRangeDate,}}>
      {children}
    </DateRangeContext.Provider>
  );
}

export const useDateRange = () => {
  const context = useContext(DateRangeContext);
  if (context === undefined) {
    throw new Error('useDateRange must be used within a DateRangeProvider');
  }
  return {
    range_date: context.range_date,
    setRangeDate: context.setRangeDate,
  };
};