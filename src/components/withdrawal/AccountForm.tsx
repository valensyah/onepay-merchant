import { Flex, Text } from '@chakra-ui/react';
import { AButton } from '../button/AButton';
import { XInputNumber } from '../form/input/XInputNumber';
import { XForm } from '../form/XForm';
import { currencyFormatter } from '../input-number';
import { WithdrawalRequestData } from './interface';
import { Merchant } from 'data-design/src/entity/Merchant.entity';
import { useState } from 'react';

interface AccountFormProps {
	setFormData: (data: any) => void
	initialFormData: WithdrawalRequestData,
	merchant: Partial<Merchant>,
	balance: number,
	onCheckAccount: () => void,
}

export default function AccountForm({
	setFormData,
	initialFormData,
	merchant,
	onCheckAccount,
	balance,
}: AccountFormProps) {
	const [loadingButton, setLoadingButton] = useState<boolean>(false);
	return (
		<>
			<Flex gap={'15px'}>
				<AButton
					onClick={() => setFormData({ ...initialFormData, account_type: 'merchant' })}
					variant={'outline'}
					borderColor={initialFormData.account_type === 'merchant' ? '#E70000' : '#FFF'}
					color={initialFormData.account_type === 'merchant' ? '#E70000' : '#000'}
					borderRadius={initialFormData.account_type === 'merchant' ? '58px' : '0px'}
					p={initialFormData.account_type === 'merchant' ? '18px' : '0px'}
					pl={initialFormData.account_type === 'merchant' ? '20px' : '0px'}
					pr={initialFormData.account_type === 'merchant' ? '22px' : '0px'}
					transition={'border-radius .3s'}
					fontSize={'14px'}
				>
					Merchant Account
				</AButton>
				<AButton
					onClick={() => setFormData({ ...initialFormData, account_type: 'other' })}
					variant={'outline'}
					borderColor={initialFormData.account_type === 'other' ? '#E70000' : '#FFF'}
					color={initialFormData.account_type === 'other' ? '#E70000' : '#000'}
					borderRadius={'58px'}
					fontSize={'14px'}
					transition={'border-radius .3s'}
				>
					Other Account
				</AButton>
			</Flex>

			<Text color={'#E70000'} fontSize={'1.2em'} fontWeight={700}>
				{merchant.name || 'Merchant Name'}
			</Text>

			<XForm
				direction='row'
				forms={[
					{
						type: 'text',
						key: 'bank_name',
						placeholder: 'Bank Name',
						label: 'Bank',
						required: true,
						value: initialFormData.bank_name,
						disabled: initialFormData.account_type === 'merchant',
						onChange(bank_name: string) {
							setFormData({ ...initialFormData, bank_name });
						},
					},
					{
						type: 'text',
						key: 'account_number',
						placeholder: 'Account Number',
						label: 'Account Number',
						required: true,
						value: initialFormData.account_number,
						disabled: initialFormData.account_type === 'merchant',
						onChange(account_number: string) {
							setFormData({ ...initialFormData, account_number });
						},
					},
				]}
			/>
			<Flex direction={'column'}>
				<XInputNumber
					label={'Amount'}
					value={initialFormData.amount}
					onChange={(amount: number) => setFormData({ ...initialFormData, amount })}
					hint={'Minimum withdrawal amount is 100,000'}
					key='amount'
					placeholder='Type amount...'
					type='number'
					required
				/>
				<Text color={'#6E7191'} fontSize={'12px'} fontWeight={400}>
					Current balance: <Text as={'span'} color={'#E70000'} fontSize={'12px'} fontWeight={600}>{currencyFormatter.format(balance)}</Text>
				</Text>
			</Flex>

			<Flex direction={'row'}>
				<AButton
					onClick={onCheckAccount}
					isLoading={loadingButton}
					borderRadius={'58px'}
					disabled={loadingButton}
					variant={'primary'}
					fontSize={'17px'}
					p={'16px 24px'}
					w={'256px'}
					h={'48px'}
				>
					Check account
				</AButton>
			</Flex>
		</>
	)
}
