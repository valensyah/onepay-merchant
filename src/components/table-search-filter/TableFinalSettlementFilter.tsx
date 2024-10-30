import { Button, Flex, Image, Radio, RadioGroup, Stack, Text } from "@chakra-ui/react";
import { useState } from "react";
import { AButton } from "../button/AButton";
import { XInputRangeDate } from "../form/input/XInputRangeDate";
import { XInputSelect } from "../form/input/XInputSelect";
import { XInputText } from "../form/input/XInputText";

interface TableFinalSettlementFilterProps {
  selectedRangeDate: Date[]
  onSelectedRangeDate(dates: Date[]): void
  onSubmit?(): void
  loading?: boolean
}

export function TableFinalSettlementFilter(props: TableFinalSettlementFilterProps) {
  return (
    <Flex
      align={'center'}
      gap={'12px'}>
      <XInputRangeDate 
        rightItem={<Image 
          mr={'12px'}
          w={'20px'}
          h={'20px'}
          objectFit={'contain'}
          src={'/icons/icon-calendar.svg'} />}
        type={'range-date'} 
        key={''}
        dates={props.selectedRangeDate}
        onDateChange={props.onSelectedRangeDate}
        style={{
          paddingRight: '36px',
          width: '250px'
        }} />
      <AButton
        onClick={props.onSubmit}
        isLoading={props.loading}>
        Search
      </AButton>
    </Flex>
  );
}
