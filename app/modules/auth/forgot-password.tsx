import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, KeyboardAvoidingView, Platform } from 'react-native';
import { TextInput, Button, Text, Title, useTheme, HelperText } from 'react-native-paper';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Link, router } from 'expo-router';
import { useTranslation } from 'react-i18next';
import forgotPasswordSchema, { ForgotPasswordFormData } from '../../schemas/forgotPasswordSchema';
import AuthLogo from '../../components/AuthLogo';

export default function ForgotPasswordScreen() {
	const theme = useTheme();
	const { t } = useTranslation();
	const [isLoading, setIsLoading] = useState(false);

	const {
		control,
		handleSubmit,
		formState: { errors },
	} = useForm<ForgotPasswordFormData>({
		resolver: zodResolver(forgotPasswordSchema),
		defaultValues: {
			email: '',
		},
	});

	const onSubmit = async (data: ForgotPasswordFormData) => {
		setIsLoading(true);
		try {
			// In a real app, send reset email here
			console.log('Sending reset email to:', data.email);
			router.push('/modules/auth/reset-password');
		} catch (error) {
			console.error('Password reset error:', error);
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

				<Text style={styles.title}>{t('auth.forgotPassword')}</Text>
				<Text style={styles.subtitle}>
					{t('auth.resetPasswordInstruction')}
				</Text>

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

				<Button
					mode="contained"
					onPress={handleSubmit(onSubmit)}
					loading={isLoading}
					disabled={isLoading}
					style={styles.submitButton}
				>
					{t('auth.getCode')}
				</Button>

				<View style={styles.forgotContainer}>
					<Text>{t('auth.rememberLogin')} </Text>
					<Link href="/modules/auth/login" asChild>
						<Text style={{ fontWeight: 700 }}>{t('auth.backToLogin')}</Text>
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
	iconContainer: {
		alignItems: 'center',
		marginBottom: 20,
	},
	icon: {
		fontSize: 60,
	},
	title: {
		textAlign: 'center',
		marginBottom: 16,
		fontSize: 28,
		fontWeight: 500,
	},
	subtitle: {
		textAlign: 'center',
		marginBottom: 32,
		opacity: 0.7,
		paddingHorizontal: 20,
	},
	submitButton: {
		marginVertical: 8,
		paddingVertical: 8,
	},
	backButton: {
		marginTop: 8,
	},
	forgotContainer: {
		flexDirection: 'row',
		justifyContent: 'center',
		alignItems: 'center',
		marginTop: 16,
	},
});