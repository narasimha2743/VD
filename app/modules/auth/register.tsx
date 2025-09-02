import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, KeyboardAvoidingView, Platform } from 'react-native';
import { TextInput, Button, Text, Title, useTheme, HelperText } from 'react-native-paper';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Link, router } from 'expo-router';
import { useTranslation } from 'react-i18next';
import useAuth from '../../contexts/AuthContext';
import registerSchema, { RegisterFormData } from '../../schemas/registerSchema';
import AuthLogo from '../../components/AuthLogo';

export default function RegisterScreen() {
	const theme = useTheme();
	const { t } = useTranslation();
	const { register } = useAuth();
	const [showPassword, setShowPassword] = useState(false);
	const [showConfirmPassword, setShowConfirmPassword] = useState(false);
	const [isLoading, setIsLoading] = useState(false);

	const {
		control,
		handleSubmit,
		formState: { errors },
	} = useForm<RegisterFormData>({
		resolver: zodResolver(registerSchema),
		defaultValues: {
			firstName: '',
			lastName: '',
			email: '',
			password: '',
			confirmPassword: '',
		},
	});

	const onSubmit = async (data: RegisterFormData) => {
		setIsLoading(true);
		try {
			await register({
				firstName: data.firstName,
				lastName: data.lastName,
				email: data.email,
				password: data.password,
			});
			router.replace('/modules/auth/otp');
		} catch (error) {
			console.error('Registration error:', error);
		} finally {
			setIsLoading(false);
		}
	};

	return (
		<KeyboardAvoidingView
			behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
			style={[styles.container, { backgroundColor: theme.colors.background }]}
		>
			<ScrollView contentContainerStyle={styles.scrollContent}>
				<AuthLogo />
				<Text style={styles.title}>{t('auth.register')}</Text>

				<View style={styles.nameContainer}>
					<Controller
						control={control}
						name="firstName"
						render={({ field: { onChange, onBlur, value } }) => (
							<View style={{ ...styles.nameInput, marginBottom: errors.firstName ? 5 : 35 }}>
								<TextInput
									label={t('auth.firstName')}
									value={value}
									onChangeText={onChange}
									onBlur={onBlur}
									mode='outlined'
									error={!!errors.firstName}
									left={<TextInput.Icon icon="account" color={theme.colors.primary} />}
								/>
								{errors.firstName && (
									<HelperText type="error" visible={!!errors.firstName}>
										{errors.firstName.message}
									</HelperText>
								)}
							</View>
						)}
					/>

					<Controller
						control={control}
						name="lastName"
						render={({ field: { onChange, onBlur, value } }) => (
							<View style={{ ...styles.nameInput, marginBottom: errors.lastName ? 5 : 35 }}>
								<TextInput
									label={t('auth.lastName')}
									value={value}
									onChangeText={onChange}
									onBlur={onBlur}
									mode='outlined'
									error={!!errors.lastName}
									left={<TextInput.Icon icon="account" color={theme.colors.primary} />}
								/>
								{errors.lastName && (
									<HelperText type="error" visible={!!errors.lastName}>
										{errors.lastName.message}
									</HelperText>
								)}
							</View>
						)}
					/>
				</View>

				<Controller
					control={control}
					name="email"
					render={({ field: { onChange, onBlur, value } }) => (
						<View style={{ marginBottom: errors.email ? 5 : 35 }}>
							<TextInput
								label={t('auth.email')}
								value={value}
								onChangeText={onChange}
								onBlur={onBlur}
								mode='outlined'
								error={!!errors.email}
								keyboardType="email-address"
								autoCapitalize="none"
								left={<TextInput.Icon icon="email" color={theme.colors.primary} />}
							/>
							{errors.email && (
								<HelperText type="error" visible={!!errors.email}>
									{errors.email.message}
								</HelperText>
							)}
						</View>
					)}
				/>

				<Controller
					control={control}
					name="password"
					render={({ field: { onChange, onBlur, value } }) => (
						<View style={{ marginBottom: errors.password ? 5 : 35 }}>
							<TextInput
								label={t('auth.password')}
								value={value}
								onChangeText={onChange}
								onBlur={onBlur}
								mode='outlined'
								error={!!errors.password}
								secureTextEntry={!showPassword}
								left={<TextInput.Icon icon="lock" color={theme.colors.primary} />}
								right={
									<TextInput.Icon
										icon={showPassword ? 'eye-off' : 'eye'}
										onPress={() => setShowPassword(!showPassword)}
										color={theme.colors.primary}
									/>
								}
							/>
							{errors.password && (
								<HelperText type="error" visible={!!errors.password}>
									{errors.password.message}
								</HelperText>
							)}
						</View>
					)}
				/>

				<Controller
					control={control}
					name="confirmPassword"
					render={({ field: { onChange, onBlur, value } }) => (
						<View style={{ marginBottom: errors.confirmPassword ? 5 : 35 }}>
							<TextInput
								label={t('auth.confirmPassword')}
								value={value}
								onChangeText={onChange}
								onBlur={onBlur}
								mode='outlined'
								error={!!errors.confirmPassword}
								secureTextEntry={!showConfirmPassword}
								left={<TextInput.Icon icon="lock-check" color={theme.colors.primary} />}
								right={
									<TextInput.Icon
										icon={showConfirmPassword ? 'eye-off' : 'eye'}
										onPress={() => setShowConfirmPassword(!showConfirmPassword)}
										color={theme.colors.primary}
									/>
								}
							/>
							{errors.confirmPassword && (
								<HelperText type="error" visible={!!errors.confirmPassword}>
									{errors.confirmPassword.message}
								</HelperText>
							)}
						</View>
					)}
				/>

				<Button
					mode="contained"
					onPress={handleSubmit(onSubmit)}
					loading={isLoading}
					disabled={isLoading}
					style={styles.registerButton}
				>
					{t('auth.register')}
				</Button>

				<View style={styles.loginContainer}>
					<Text>{t('auth.alreadyHaveAccount')} </Text>
					<Link href="/modules/auth/login" asChild>
						<Text style={{ fontWeight: 700}}>{t('auth.login')}</Text>
					</Link>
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
	surface: {
		padding: 20,
		borderRadius: 12,
	},
	title: {
		textAlign: 'center',
		marginBottom: 16,
		fontSize: 28,
		fontWeight: 500,
	},
	subtitle: {
		textAlign: 'center',
		marginBottom: 24,
		opacity: 0.7,
	},
	nameContainer: {
		flexDirection: 'row',
		gap: 12,
	},
	nameInput: {
		flex: 1,
	},
	registerButton: {
		marginVertical: 8,
		paddingVertical: 8,
	},
	loginContainer: {
		flexDirection: 'row',
		justifyContent: 'center',
		alignItems: 'center',
		marginTop: 16,
	},
});
