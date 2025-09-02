import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, KeyboardAvoidingView, Platform } from 'react-native';
import { TextInput, Button, Text, Title, useTheme, HelperText, Surface } from 'react-native-paper';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Link, router } from 'expo-router';
import { useTranslation } from 'react-i18next';
import useAuth from '../../contexts/AuthContext';
import loginSchema, { LoginFormData } from '../../schemas/loginSchema';
import AuthLogo from '../../components/AuthLogo';

export default function LoginScreen() {
	const theme = useTheme();
	const { t } = useTranslation();
	const { login } = useAuth();
	const [showPassword, setShowPassword] = useState(false);
	const [isLoading, setIsLoading] = useState(false);

	const {
		control,
		handleSubmit,
		formState: { errors },
	} = useForm<LoginFormData>({
		resolver: zodResolver(loginSchema),
		defaultValues: {
			email: '',
			password: '',
		},
	});

	const onSubmit = async (data: LoginFormData) => {
		setIsLoading(true);
		try {
			await login(data.email, data.password);
			router.replace('/modules/auth/otp');
		} catch (error) {
			console.error('Login error:', error);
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
				{/* <Surface style={styles.surface} elevation={2}> */}
				<AuthLogo />
				<Text style={styles.title}>{t('auth.login')}</Text>

				<Controller
					control={control}
					name="email"
					render={({ field: { onChange, onBlur, value } }) => (
						<View style={{ marginBottom : errors.email ? 5 : 35 }}>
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
						<View style={{ marginBottom : errors.password ? 5 : 35 }}>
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

				<View style={styles.forgotPassword}>
					<Link href="/modules/auth/forgot-password" asChild>
						<Text style={{ fontWeight: 700}}>{t('auth.forgotPassword')}</Text>
					</Link>
				</View>

				<Button
					mode="contained"
					onPress={handleSubmit(onSubmit)}
					loading={isLoading}
					disabled={isLoading}
					style={styles.loginButton}
				>
					{t('auth.login')}
				</Button>

				<View style={styles.registerContainer}>
					<Text>{t('auth.dontHaveAccount')} </Text>
					<Link href="/modules/auth/register" asChild>
						<Text style={{ fontWeight: 700}}>{t('auth.register')}</Text>
					</Link>
				</View>
				{/* </Surface> */}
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
	forgotPassword: {
		alignItems: 'flex-end',
		marginBottom: 16,
	},
	loginButton: {
		marginVertical: 8,
		paddingVertical: 8,
	},
	registerContainer: {
		flexDirection: 'row',
		justifyContent: 'center',
		alignItems: 'center',
		marginTop: 16,
	},
});
