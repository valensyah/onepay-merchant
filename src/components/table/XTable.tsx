import {
  Box,
  Button,
  Flex,
  IconButton,
  Image,
  Input,
  Popover,
  PopoverArrow,
  PopoverBody,
  PopoverCloseButton,
  PopoverContent,
  PopoverHeader,
  PopoverTrigger,
  Spinner,
  Table,
  TableContainer,
  Tbody,
  Td,
  Text,
  Th,
  Thead,
  Tr,
  background,
} from '@chakra-ui/react';
import { AButton } from '../button/AButton';
import { OptionData } from '../form/interface';
import {
  BackgroundColumn,
  FontColor,
  XTableActionItem,
  XTableData,
  XTableFilterType,
  XTableHeaderItem,
} from './interface';
import { XTableFilter } from './XTableFilter';

interface XTableProps<T> {
  data: XTableData<T>;
  loading?: boolean;
  noMinH?: boolean;
}

export function XTable<T>(props: XTableProps<T>) {
  const actions = props.data.action ?? [];

  function getFilterValueString(filter: XTableFilterType) {
    if (filter.type === 'dropdown') {
      return (filter.options ?? []).find(
        (o: OptionData) => o.value == filter.value,
      )?.label;
    }

    return filter.value;
  }

  return (
    <Box outline={'none'} w={'100%'} overflow={'auto'} position={'relative'}>
      <Box tabIndex={1} />
      {props.loading && (
        <Flex
          w={'100%'}
          h={'100%'}
          align={'center'}
          justify={'center'}
          position={'absolute'}
          bg={'#FFF9'}
        >
          <Spinner mt={'30px'} color="blue" />
        </Flex>
      )}
      <TableContainer
        w={'100%'}
        minH={props.noMinH ? undefined : '250px'}
        outline={'none'}
      >
        <Table size="sm" outline={'none'}>
          <Thead bg={'#EFF0F6'}>
            <Tr>
              {props.data.header.map((header: XTableHeaderItem, i: number) => (
                <Th key={i} p={'10px 16px'} pr={'32px'} verticalAlign={'top'}>
                  <Box>
                    <Flex position={'relative'} align={'center'} gap={'4px'} justifyContent={'center'}>
                      {header.sort === 'asc' && (
                        <Image
                          src={'/icons/icon-arrow-up-2.svg'}
                          onClick={() =>
                            header.onFilterSort &&
                            header.onFilterSort(
                              !header.sort
                                ? 'asc'
                                : header.sort === 'asc'
                                ? 'desc'
                                : undefined,
                              {
                                key: header.key,
                                value: header.filter?.value,
                              },
                            )
                          }
                          style={{
                            width: '15px',
                            height: '15px',
                            cursor: 'pointer',
                          }}
                        />
                      )}
                      {header.sort === 'desc' && (
                        <Image
                          src={'/icons/icon-arrow-down-2.svg'}
                          onClick={() =>
                            header.onFilterSort &&
                            header.onFilterSort(
                              !header.sort
                                ? 'asc'
                                : header.sort === 'asc'
                                ? 'desc'
                                : undefined,
                              {
                                key: header.key,
                                value: header.filter?.value,
                              },
                            )
                          }
                          style={{
                            width: '15px',
                            height: '15px',
                            cursor: 'pointer',
                          }}
                        />
                      )}
                      <Text
                        userSelect={'none'}
                        onClick={() =>
                          header.onFilterSort &&
                          header.onFilterSort(
                            !header.sort
                              ? 'asc'
                              : header.sort === 'asc'
                              ? 'desc'
                              : undefined,
                            {
                              key: header.key,
                              value: header.filter?.value,
                            },
                          )
                        }
                        cursor={'pointer'}
                        textTransform={'none'}
                        fontWeight={400}
                        fontSize={'1.2em'}
                        color={'#000'}
                      >
                        {header.label}
                      </Text>
                      {header.filter && (
                        <Box>
                          <XTableFilter
                            label={header.label}
                            filter={header.filter}
                            onFilter={(value: any) =>
                              header.onFilterSort &&
                              header.onFilterSort(header.sort, {
                                key: header.key,
                                value,
                              })
                            }
                          />
                        </Box>
                      )}
                    </Flex>
                    {header.filter?.value && (
                      <Flex align={'center'} mt={'4px'} gap={'4px'}>
                        <Text
                          textTransform={'none'}
                          fontWeight={500}
                          letterSpacing={'0'}
                        >
                          "{getFilterValueString(header.filter)}"
                        </Text>
                        <Image
                          src={'/icons/icon-close.svg'}
                          onClick={() =>
                            header.onFilterSort &&
                            header.onFilterSort(header.sort, {
                              key: header.key,
                              value: undefined,
                            })
                          }
                          style={{
                            cursor: 'pointer',
                          }}
                        />
                      </Flex>
                    )}
                  </Box>
                </Th>
              ))}
              {actions.map((_, i: number) => (
                <Th key={i} />
              ))}
            </Tr>
          </Thead>
          <Tbody>
            {props.data.data.map((row: T, i: number) => (
              <Tr
                h={'3.0em'}
                onClick={() =>
                  props.data.onRowClick && props.data.onRowClick(row)
                }
                cursor={props.data.onRowClick ? 'pointer' : 'default'}
                // bg={(i % 2 === 0) ? '#EDF2F7' : 'FFF'}
                _hover={{
                  background: props.data.onRowClick
                    ? 'rgb(255, 245, 232)'
                    : undefined,
                }}
                key={i}
              >
                {props.data.header.map(
                  (header: XTableHeaderItem, j: number) => (
                    <Td borderColor={'#F5F5F5'} key={j}>
                      <Flex
                        justifyContent={'center'}
                        p={'5px'}
                        borderRadius={'5px'}
                        bg={
                          header.backgroundColumnCustom?.(row)
                            ? header.backgroundColumnCustom(row)
                            : header.backgroundColumn
                            ? header.backgroundColumn
                            : BackgroundColumn.DEFAULT
                        }
                        color={
                          header.fontColorCostum?.(row)
                            ? header.fontColorCostum(row)
                            : header.fontColor
                            ? header.fontColor
                            : FontColor.DEFAULT
                        }
                        fontWeight={
                          header.fontWeightCustom?.(row)
                          ? header.fontWeightCustom(row)
                          : header.fontWeight
                          ? header.fontWeight
                          : '400'
                        }
                      >
                        {header.renderValue
                          ? header.renderValue(row)
                          : (row as any)[header.key]}
                      </Flex>
                    </Td>
                  ),
                )}
                {actions.map((action: XTableActionItem<T>, j: number) => {
                  const disabled = action.disabled && action.disabled(row);
                  return (
                    <Td key={props.data.header.length + j + 1}>
                      <AButton
                        p={'12px 24px !important'}
                        disabled={disabled}
                        size={'sm'}
                        bg={
                          (action.type === 'danger' ? 'red' : 'gray') +
                          ' !important'
                        }
                        color={'white'}
                        onClick={(e) => {
                          if (!action.onClick) {
                            return;
                          }
                          e.preventDefault();
                          e.stopPropagation();
                          action.onClick(row);
                        }}
                      >
                        {action.label}
                      </AButton>
                    </Td>
                  );
                })}
              </Tr>
            ))}
          </Tbody>
        </Table>
      </TableContainer>
    </Box>
  );
}
