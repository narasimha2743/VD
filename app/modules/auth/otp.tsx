import React, { useState, useRef } from 'react';
import { View, StyleSheet, ScrollView, KeyboardAvoidingView, Platform, TextInput as RNTextInput } from 'react-native';
import { Button, Text, useTheme, HelperText } from 'react-native-paper';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { router } from 'expo-router';
import { useTranslation } from 'react-i18next';
import useAuth from '../../contexts/AuthContext';
import otpSchema, { OTPFormData } from '../../schemas/otpSchema';
import AuthLogo from '../../components/AuthLogo';

export default function OTPScreen() {
	const theme = useTheme();
	const { t } = useTranslation();
	const { verifyOTP } = useAuth();
	const [isLoading, setIsLoading] = useState(false);
	const [otpValues, setOtpValues] = useState(['', '', '', '', '', '']);
	const inputRefs = useRef<(RNTextInput | null)[]>([]);

	const {
		control,
		handleSubmit,
		formState: { errors },
		setValue,
		trigger,
	} = useForm<OTPFormData>({
		resolver: zodResolver(otpSchema),
		defaultValues: {
			otp: '',
		},
	});

	const handleOtpChange = (value: string, index: number) => {
		const newOtpValues = [...otpValues];
		newOtpValues[index] = value;
		setOtpValues(newOtpValues);
		
		const fullOtp = newOtpValues.join('');
		setValue('otp', fullOtp);
		
		if (value && index < 5) {
			inputRefs.current[index + 1]?.focus();
		}
		
		if (fullOtp.length === 6) {
			trigger('otp');
		}
	};

	const handleKeyPress = (key: string, index: number) => {
		if (key === 'Backspace' && !otpValues[index] && index > 0) {
			inputRefs.current[index - 1]?.focus();
		}
	};

	const onSubmit = async (data: OTPFormData) => {
		setIsLoading(true);
		try {
			await verifyOTP(data.otp);
			router.replace('/(tabs)/products');
		} catch (error) {
			console.error('OTP verification error:', error);
		} finally {
			setIsLoading(false);
		}
	};

	const resendOTP = async () => {
		console.log('Resending OTP...');
		setOtpValues(['', '', '', '', '', '']);
		setValue('otp', '');
		inputRefs.current[0]?.focus();
	};

	return (
		<KeyboardAvoidingView
			behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
			style={[styles.container, { backgroundColor: theme.colors.background }]}
		>
			<ScrollView contentContainerStyle={styles.scrollContent}>
				<AuthLogo />
				<Text style={styles.title}>{t('auth.verifyOTP')}</Text>
				<Text style={styles.subtitle}>
					{t('auth.otpInstruction')}
				</Text>

				<Controller
					control={control}
					name="otp"
					render={() => (
						<View style={styles.otpContainer}>
							<View style={styles.otpBoxesContainer}>
								{[0, 1, 2, 3, 4, 5].map((index) => (
									<RNTextInput
										key={index}
										ref={(ref) => { inputRefs.current[index] = ref; }}
										style={[
											styles.otpBox,
											{
												backgroundColor: theme.colors.surfaceVariant,
												borderColor: otpValues[index] 
													? theme.colors.primary 
													: errors.otp 
													? theme.colors.error 
													: theme.colors.outline,
												color: theme.colors.onSurface,
											},
										]}
										value={otpValues[index]}
										onChangeText={(text) => handleOtpChange(text, index)}
										onKeyPress={({ nativeEvent }) => handleKeyPress(nativeEvent.key, index)}
										keyboardType="numeric"
										maxLength={1}
										selectTextOnFocus
										autoComplete="sms-otp"
										textContentType="oneTimeCode"
									/>
								))}
							</View>
							{errors.otp && (
								<HelperText type="error" visible={!!errors.otp} style={styles.errorText}>
									{errors.otp.message}
								</HelperText>
							)}
						</View>
					)}
				/>

				<Button
					mode="contained"
					onPress={handleSubmit(onSubmit)}
					loading={isLoading}
					disabled={isLoading || otpValues.join('').length !== 6}
					style={styles.verifyButton}
				>
					{t('auth.verifyOTP')}
				</Button>

				<View style={styles.resendContainer}>
					<Text>{t('auth.didntReceiveCode')} </Text>
					<Button mode="text" onPress={resendOTP} compact>
						{t('auth.resendOTP')}
					</Button>
				</View>
			</ScrollView>
		</KeyboardAvoidingView>
	);
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
	},
	scrollContent: {
		flexGrow: 1,
		justifyContent: 'center',
		padding: 20,
	},
	title: {
		textAlign: 'center',
		marginBottom: 16,
		fontSize: 28,
		fontWeight: '500' as any,
	},
	subtitle: {
		textAlign: 'center',
		marginBottom: 32,
		opacity: 0.7,
	},
	otpContainer: {
		marginBottom: 32,
	},
	otpBoxesContainer: {
		flexDirection: 'row',
		justifyContent: 'space-between',
		paddingHorizontal: 20,
	},
	otpBox: {
		width: 45,
		height: 55,
		borderWidth: 2,
		borderRadius: 8,
		textAlign: 'center',
		fontSize: 24,
		fontWeight: 'bold',
	},
	errorText: {
		textAlign: 'center',
		marginTop: 8,
	},
	verifyButton: {
		marginVertical: 8,
		paddingVertical: 8,
	},
	resendContainer: {
		flexDirection: 'row',
		justifyContent: 'center',
		alignItems: 'center',
		marginTop: 16,
	},
});