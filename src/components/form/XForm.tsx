import { Box, Flex, Text } from "@chakra-ui/react";
import { XInputDate } from "./input/XInputDate";
import { XInputFile } from "./input/XInputFile";
import { XInputMultipleCheck } from "./input/XInputMultipleCheck";
import { XInputMultiValue } from "./input/XInputMultiValue";
import { XInputNumber } from "./input/XInputNumber";
import { XInputPassword } from "./input/XInputPassword";
import { XInputRadioTick } from "./input/XInputRadioTick";
import { XInputSelect } from "./input/XInputSelect";
import { XInputSwitch } from "./input/XInputSwitch";
import { XInputText } from "./input/XInputText";
import { XInputTextarea } from "./input/XInputTextarea";
import { XInputTime } from "./input/XInputTime";
import { XFormItem } from "./interface";
import { XInputCustomFile } from "./input/XInputCustomFile";
import { XInputReconfirmPassword } from "./input/XInputReconfirmPassword";
import { XInputTextNumberOnly } from "./input/XInputTextNumberOnly";

interface XFormProps {
  forms: XFormItem[]
  gap?: string | number
  direction?: 'row' | 'column'
}

export function XForm(props: XFormProps) {
  return (
    <Flex 
      w={'100%'}
      direction={props.direction ?? 'column'}
      gap={props.gap ?? '24px'}>
      {
        props.forms.filter((form: XFormItem) => !form.hide).map((form: XFormItem, i: number) => {
          return (
            <Flex 
              w={'100%'} 
              key={i}>
              <Box flex={1}>
                {
                  (() => {
                    switch (form.type) {
                      case 'text': return (
                        <XInputText {...form} />
                      );
                      case 'number': return (
                        <XInputNumber {...form} />
                      );
                      case 'password': return (
                        <XInputPassword {...form} />
                      );
                      case 'reconfirm-password': return (
                        <XInputReconfirmPassword {...form} />
                      );
                      case 'dropdown': return (
                        <XInputSelect {...form} chakraStyles={
                          {
                            control(x) {
                              return {
                                ...x,
                                py: "8px",
                                border: `solid 1.8px`,
                                borderColor: form.error ? 'red' : '#C7C9D9',
                              }
                            }
                          }
                        } />
                      );
                      case 'switch': return (
                        <XInputSwitch {...form} />
                      );
                      case 'multiple-check': return (
                        <XInputMultipleCheck {...form} />
                      );
                      case 'textarea': return (
                        <XInputTextarea {...form} />
                      );
                      case 'multivalue': return (
                        <XInputMultiValue {...form} />
                      );
                      case 'date': return (
                        <XInputDate {...form} />
                      );
                      case 'time': return (
                        <XInputTime {...form} />
                      );
                      case 'radio-tick': return (
                        <XInputRadioTick {...form} />
                      );
                      case 'file': return (
                        <XInputFile {...form} />
                      );
                      case 'custom-file': return (
                        <XInputCustomFile {...form} />
                      );
                      case 'text-number-only': return (
                        <XInputTextNumberOnly  {...form} />
                      );
                    }
                  })()
                }
              </Box>
            </Flex>
          );
        })
      }
    </Flex>
  );
}
