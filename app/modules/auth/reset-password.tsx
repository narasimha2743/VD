import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, KeyboardAvoidingView, Platform } from 'react-native';
import { TextInput, Button, Text, useTheme, HelperText } from 'react-native-paper';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Link, router } from 'expo-router';
import resetPasswordSchema, { ResetPasswordFormData } from '../../schemas/resetPasswordSchema';
import AuthLogo from '../../components/AuthLogo';

export default function ResetPasswordScreen() {
	const theme = useTheme();
	const [showPassword, setShowPassword] = useState(false);
	const [showConfirmPassword, setShowConfirmPassword] = useState(false);
	const [isLoading, setIsLoading] = useState(false);

	const {
		control,
		handleSubmit,
		formState: { errors },
	} = useForm<ResetPasswordFormData>({
		resolver: zodResolver(resetPasswordSchema),
		defaultValues: {
			password: '',
			confirmPassword: '',
		},
	});

	const onSubmit = async (data: ResetPasswordFormData) => {
		setIsLoading(true);
		try {
			// In a real app, reset password here
			console.log('Resetting password');
			router.replace('/modules/auth/login');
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

				<Text style={styles.title}>Reset Password</Text>
				<Text style={styles.subtitle}>
					Create a new password for your account
				</Text>

				<Controller
					control={control}
					name="password"
					render={({ field: { onChange, onBlur, value } }) => (
						<View style={{ marginBottom: errors.password ? 5 : 35 }}>
							<TextInput
								label="New Password"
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
								label="Confirm New Password"
								value={value}
								onChangeText={onChange}
								onBlur={onBlur}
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
					style={styles.resetButton}
				>
					Reset Password
				</Button>

				<View style={styles.resetContainer}>
					<Text>Already have an account? </Text>
					<Link href="/modules/auth/login" asChild>
						<Text style={{ fontWeight: 700 }}>Login</Text>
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
	resetButton: {
		marginVertical: 8,
		paddingVertical: 8,
	},
	backButton: {
		marginTop: 8,
	},
	resetContainer: {
		flexDirection: 'row',
		justifyContent: 'center',
		alignItems: 'center',
		marginTop: 16,
	},
});