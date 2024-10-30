import { Flex, Image } from "@chakra-ui/react";
import { useEffect, useState } from "react";
import { XInputRangeDate } from "../form/input/XInputRangeDate";
import { XInputText } from "../form/input/XInputText";

interface TableSearchFilterProps {
  dates: Date[]
  onDatesChange(dates: Date[]): void
  query: string
  onQueryChange(query: string): void
  placeholder?: string
}

const TYPING_TIME_DELAY = 500;
export function TableSearchFilter(props: TableSearchFilterProps) {
  const [q, setQ] = useState<string>(props.query);

  useEffect(() => {
    const timeout_id = setTimeout(() => props.onQueryChange(q), TYPING_TIME_DELAY);
    return () => clearTimeout(timeout_id);
  }, [q]);

  return (
    <Flex
      align={'center'}
      gap={'12px'}>
      <XInputText
        leftItem={<Image 
          ml={'12px'}
          w={'20px'}
          h={'20px'}
          objectFit={'contain'}
          src={'/icons/icon-search.svg'} />}
        placeholder={props.placeholder}
        key={''}
        value={q}
        onChange={setQ}
        style={{
          paddingLeft: '36px',
          width: '250px'
        }} />
      <XInputRangeDate 
        rightItem={<Image 
          mr={'12px'}
          w={'20px'}
          h={'20px'}
          objectFit={'contain'}
          src={'/icons/icon-calendar.svg'} />}
        type={'range-date'} 
        dates={props.dates}
        onDateChange={props.onDatesChange}
        key={''}
        style={{
          paddingRight: '36px',
          width: '250px',
          height: '3.15rem !important'
        }} />
    </Flex>
  );
}
