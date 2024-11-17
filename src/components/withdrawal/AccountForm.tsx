import { Flex, Text, useToast } from '@chakra-ui/react';
import { AButton } from '../button/AButton';
import { XInputNumber } from '../form/input/XInputNumber';
import { XForm } from '../form/XForm';
import { currencyFormatter } from '../input-number';
import { WithdrawalRequestData } from './interface';
import { Merchant } from 'data-design/src/entity/Merchant.entity';
import { useCallback, useEffect, useState } from 'react';
import axios from 'axios';
import { defaultErrorToastProps } from '@/util';
import { GeneralConstant, GeneralConstantType } from 'data-design/src/entity/GeneralConstant.entity';

interface AccountFormProps {
	setFormData: (data: any) => void
	initialFormData: WithdrawalRequestData,
	merchant: Partial<Merchant>,
	balance: number,
	onCheckAccount: () => void,
	onHistoryInquery: () => void,
}

export default function AccountForm({
	setFormData,
	initialFormData,
	merchant,
	onCheckAccount,
	balance,
	onHistoryInquery
}: AccountFormProps) {
	const [loadingButton, setLoadingButton] = useState<boolean>(false);
	const [list_bank_name, setListBankName] = useState<GeneralConstant[]>([]);
	const [account_type, setAccountType] = useState<'merchant' | 'other'>('merchant');
	const toast = useToast();


	const getListBank = useCallback(async () => {
		try {
			const response = await axios.get('/constant', {
				params: { type: GeneralConstantType.BANK_NAME },
			})
			console.log(response.data)
			setListBankName(response.data || []);
		} catch (err: any) {
			toast({
				description: err.response?.data?.toString() || 'Error fetching balance',
				...defaultErrorToastProps,
			});
		}
	}, [toast]);

	useEffect(() => {
		getListBank();
	}, []);

	return (
		<Flex
			borderRadius={'12px'}
			bg={'#FFF'}
			p={'20px 40px'}
			direction={'column'}
			gap={'18px'}
			w={'100%'}
		>
			<Flex dir='column' justify={'space-between'}>
				<Flex gap={'15px'}>
					<AButton
						onClick={() => setAccountType('merchant')}
						variant={'outline'}
						borderColor={account_type === 'merchant' ? '#E70000' : '#FFF'}
						color={account_type === 'merchant' ? '#E70000' : '#000'}
						borderRadius={account_type === 'merchant' ? '58px' : '0px'}
						p={account_type === 'merchant' ? '18px' : '0px'}
						pl={account_type === 'merchant' ? '20px' : '0px'}
						pr={account_type === 'merchant' ? '22px' : '0px'}
						transition={'border-radius .3s'}
						fontSize={'14px'}
					>
						Merchant Account
					</AButton>
					<AButton
						onClick={() => setAccountType('other')}
						variant={'outline'}
						borderColor={account_type === 'other' ? '#E70000' : '#FFF'}
						color={account_type === 'other' ? '#E70000' : '#000'}
						borderRadius={'58px'}
						fontSize={'14px'}
						transition={'border-radius .3s'}
					>
						Other Account
					</AButton>
				</Flex>
				<AButton
					variant={'outline'}
					color={"#E70000"}
					borderRadius={'58px'}
					borderColor={'#E70000'}
					onClick={() => onHistoryInquery()}
				>
					History Inquery
				</AButton>
			</Flex>

			<Text color={'#E70000'} fontSize={'1.2em'} fontWeight={700}>
				{merchant.name || 'Merchant Name'}
			</Text>

			{account_type === 'merchant' && (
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
							disabled: account_type === 'merchant',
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
							disabled: account_type === 'merchant',
							onChange(account_number: string) {
								setFormData({ ...initialFormData, account_number });
							},
						},
					]}
				/>
			)}
			{account_type === 'other' && (
				<XForm
					direction='row'
					forms={[
						{
							type: 'dropdown',
							key: 'bank_name',
							placeholder: 'Bank Name',
							label: 'Bank',
							required: true,
							value: initialFormData.bank_name,
							onChange(bank_name: string) {
								setFormData({ ...initialFormData, bank_name });
							},
							options: list_bank_name.map((bank) => ({
								label: bank.label,
								value: bank.label,
							})),
						},
						{
							type: 'text',
							key: 'account_number',
							placeholder: 'Account Number',
							label: 'Account Number',
							required: true,
							value: initialFormData.account_number,
							onChange(account_number: string) {
								setFormData({ ...initialFormData, account_number });
							},
						},
					]}
				/>
			)}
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
		</Flex>
	)
}
