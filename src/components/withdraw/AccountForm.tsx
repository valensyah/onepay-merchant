import { Flex, Text, useToast, Image } from '@chakra-ui/react';
import { AButton } from '../button/AButton';
import { XInputNumber } from '../form/input/XInputNumber';
import { XForm } from '../form/XForm';
import { currencyFormatter } from '../input-number';
import { Merchant } from 'data-design/src/entity/Merchant.entity';
import { useCallback, useEffect, useState } from 'react';
import axios from 'axios';
import { defaultErrorToastProps } from '@/util';
import { PaymentResourceDisbursement } from 'data-design/src/entity/PaymentResourceDisbursement.entity';
import { WithdrawInqeuryRequestData } from './interface';

interface AccountFormProps {
	setFormData: (data: any) => void
	initialFormData: WithdrawInqeuryRequestData,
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
	const [list_bank_name, setListBankName] = useState<PaymentResourceDisbursement[]>([]);
	const [account_type, setAccountType] = useState<'merchant' | 'other'>('merchant');
	const toast = useToast();


	const getListBank = useCallback(async () => {
		try {
			const response = await axios.get('/finance/transfer-list-bank')
			const listBank = response.data.data as PaymentResourceDisbursement[];
			setListBankName(listBank);
		} catch (err: any) {
			toast({
				description: err.response?.data?.toString() || 'Error fetching balance',
				...defaultErrorToastProps,
			});
		}
	}, [toast]);

	const changeAccountType = (type: 'merchant' | 'other') => {
		setAccountType(type);
		setFormData({ ...initialFormData, bank_code: '', account_number: '' });
	}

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
						onClick={() => changeAccountType('merchant')}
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
						onClick={() => changeAccountType('other')}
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
					bg={'#FEF2F2'}
					borderRadius={'58px'}
					borderColor={'#E70000'}
					onClick={() => onHistoryInquery()}
				>
					<Flex align={'center'} justify={'center'}>
						<Image
							my={'auto'}
							mr={'20px'}
							src="/icons/icon-inquiry-history.svg"
							width={'22px'}
						/>
						<Text>Inquiry History</Text>
					</Flex>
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
							type: 'dropdown',
							key: 'bank_code',
							placeholder: 'Bank Name',
							label: 'Bank',
							required: true,
							value: list_bank_name[0]?.assign_payment_method.channel.channel_code,
							disabled: true,
							onChange(bank_code: string) {
								setFormData({ ...initialFormData, bank_code });
							},
							options: list_bank_name.map((bank) => ({
								label: bank.assign_payment_method.channel.name,
								value: bank.assign_payment_method.channel.channel_code,
							})),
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
							key: 'bank_code',
							placeholder: 'Bank Name',
							label: 'Bank',
							required: true,
							value: initialFormData.bank_code,
							onChange(bank_code: string) {
								setFormData({ ...initialFormData, bank_code });
							},
							options: list_bank_name.map((bank) => ({
								label: bank.assign_payment_method.channel.name,
								value: bank.assign_payment_method.channel.channel_code,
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
					disabled={loadingButton || !initialFormData.bank_code || !initialFormData.account_number || !initialFormData.amount}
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
