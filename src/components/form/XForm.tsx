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
  label_color?: string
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
                        <XInputText {...form} label_color={props.label_color} />
                      );
                      case 'number': return (
                        <XInputNumber {...form} label_color={props.label_color} />
                      );
                      case 'password': return (
                        <XInputPassword {...form} label_color={props.label_color} />
                      );
                      case 'reconfirm-password': return (
                        <XInputReconfirmPassword {...form} label_color={props.label_color} />
                      );
                      case 'dropdown': return (
                        <XInputSelect {...form} label_color={props.label_color} chakraStyles={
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
                        <XInputSwitch {...form} label_color={props.label_color} />
                      );
                      case 'multiple-check': return (
                        <XInputMultipleCheck {...form} label_color={props.label_color} />
                      );
                      case 'textarea': return (
                        <XInputTextarea {...form} label_color={props.label_color} />
                      );
                      case 'multivalue': return (
                        <XInputMultiValue {...form} label_color={props.label_color} />
                      );
                      case 'date': return (
                        <XInputDate {...form} label_color={props.label_color} />
                      );
                      case 'time': return (
                        <XInputTime {...form} label_color={props.label_color} />
                      );
                      case 'radio-tick': return (
                        <XInputRadioTick {...form} label_color={props.label_color} />
                      );
                      case 'file': return (
                        <XInputFile {...form} label_color={props.label_color} />
                      );
                      case 'custom-file': return (
                        <XInputCustomFile {...form} label_color={props.label_color} />
                      );
                      case 'text-number-only': return (
                        <XInputTextNumberOnly  {...form} label_color={props.label_color} />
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
