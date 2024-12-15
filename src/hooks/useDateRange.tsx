'use client';
import React, { useContext, useState, ReactNode } from 'react';
import moment from 'moment';

interface DateRangeContextType {
  range_date: Date[];
  setRangeDate: (dates: Date[]) => void;
}

const DateRangeContext = React.createContext({
  range_date: [moment().startOf('month').toDate(), moment().endOf('month').toDate()],
  setRangeDate: (dates: Date[]) => {},
});

export function DateRangeProvider ({ children }: { children: ReactNode }) {
  const [range_date, setRangeDate] = useState<Date[]>([
    moment().startOf('month').toDate(),
    moment().endOf('month').toDate(),
  ]);

  return (
    <DateRangeContext.Provider value={{ 
      range_date, 
      setRangeDate: (dates: Date[]) => {
        console.log('dates', dates);
        setRangeDate(dates);
      },
    }}>
      {children}
    </DateRangeContext.Provider>
  );
};

export const useDateRange = (): DateRangeContextType => {
  const context = useContext(DateRangeContext);
  if (context === undefined) {
    throw new Error('useDateRange must be used within a DateRangeProvider');
  }
  return {
    range_date: context.range_date,
    setRangeDate: context.setRangeDate,
  };
};