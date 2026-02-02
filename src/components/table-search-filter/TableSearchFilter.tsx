import { Flex, Image, } from "@chakra-ui/react";
import { useEffect, useState } from "react";
import { XInputRangeDate } from "../form/input/XInputRangeDate";
import { XInputText } from "../form/input/XInputText";
import { XInputSelect } from "../form/input/XInputSelect";
import { XForm } from "../form/XForm";
import { OptionData } from "../form/interface";

interface TableSearchFilterProps {
    dates: Date[]
    onDatesChange(dates: Date[]): void
    status?: string
    onStatusChange?(status: string): void
    query: string
    onQueryChange(query: string): void
    disabledDateFilter?: boolean
    enabledDropdownFilter?: boolean
    enabledStatusFilter?: boolean
    placeholder?: string
    options?: any[]
    value?: string
}

const TYPING_TIME_DELAY = 500;

export function TableSearchFilter(props: TableSearchFilterProps) {
    const [q, setQ] = useState<string>(props.query);

    const [option_status] = useState<OptionData[]>([
      {
        label: 'All Status',
        value: 'all_status'
      },
      {
        label: 'PAID & SETTLED',
        value: 'SETTLED'
      },
      {
        label: 'PAID',
        value: 'PAID'
      },
      {
        label: 'UNPAID',
        value: 'UNPAID'
      },
      {
        label: 'EXPIRED',
        value: 'EXPIRED'
      },
      {
        label: 'FAILED',
        value: 'FAILED'
      },
      {
        label: 'VOID',
        value: 'VOIDED'
      },
      {
        label: 'REFUND',
        value: 'REFUNDED'
      }
    ]);

    useEffect(() => {
        const timeout_id = setTimeout(() => props.onQueryChange(q), TYPING_TIME_DELAY);
        return () => clearTimeout(timeout_id);
    }, [q]);

    return (
        <Flex
            align={'center'}
            gap={'12px'}>
            {
                props.enabledDropdownFilter ? (
                    <XInputSelect
                        type={"dropdown"}
                        key={""}
                        value={props.value}
                        onChange={props.onQueryChange}
                        placeholder={props.placeholder ? props.placeholder : 'Select merchant'}
                        style={{ width: '250px' }}
                        options={props.options}
                    />
                ) : (
                    <XInputText
                        leftItem={<Image
                            ml={'12px'}
                            w={'20px'}
                            h={'20px'}
                            objectFit={'contain'}
                            src={'/icons/icon-search.svg'} />}
                        placeholder={props.placeholder ? props.placeholder : 'Search'}
                        key={''}
                        value={q}
                        onChange={setQ}
                        style={{
                            paddingTop: '5px',
                            paddingBottom: '5px',
                            paddingLeft: '36px',
                            width: '280px',
                        }}
                        {...props}
                    />
                )
            }
            {
                !props.disabledDateFilter && (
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
                            width: '250px'
                        }} />)
            }
            {
              props.enabledStatusFilter && (
                <XInputSelect
                  type={"dropdown"}
                  key={"status"}
                  value={props.status}
                  onChange={props.onStatusChange}
                  placeholder={'All Status'}
                  style={{ width: '250px' }}
                  options={props.options || option_status}
                />
              )
            }
        </Flex>
    );
}
