import { forwardRef } from 'react';
import type { ComponentProps, CSSProperties, Ref } from 'react';
import { Link } from 'react-router';
import Icon, { type IconName } from '@/components/Icon';
import type { ControlSize } from '@/lib/controlSize';
import './Button.css';

type ButtonProps = {
	active?: boolean;
	height?: CSSProperties['height'];
	width?: CSSProperties['width'];
	fontSize?: CSSProperties['fontSize'];
	backgroundColor?: CSSProperties['backgroundColor'];
	icon?: IconName;
	size?: ControlSize;
} & (
	({ to?: undefined } & ComponentProps<'button'>) | ComponentProps<typeof Link>
);

const Button = forwardRef<HTMLButtonElement | HTMLAnchorElement, ButtonProps>(
	function Button(
		{
			className,
			active = false,
			height,
			width,
			fontSize,
			backgroundColor,
			icon,
			size = 'medium',
			style,
			children,
			...props
		},
		ref,
	) {
		const classes = [
			'Button',
			className,
			active ? 'Button--active' : null,
			icon !== undefined ? 'Button--with-icon' : null,
			size !== 'medium' ? `Button--size-${size}` : null,
		]
			.filter(Boolean)
			.join(' ');

		const mergedStyle = {
			...style,
			...(height !== undefined && { height }),
			...(width !== undefined && { width }),
			...(fontSize !== undefined && { fontSize }),
			...(backgroundColor !== undefined && { backgroundColor }),
		};

		return props.to === undefined ? (
			<button
				ref={ref as Ref<HTMLButtonElement>}
				className={classes}
				style={mergedStyle}
				{...props}
			>
				{icon !== undefined && (
					<Icon name={icon} className='Button__icon' />
				)}
				{children}
			</button>
		) : (
			<Link
				ref={ref as Ref<HTMLAnchorElement>}
				className={classes}
				style={mergedStyle}
				{...props}
			>
				{icon !== undefined && (
					<Icon name={icon} className='Button__icon' />
				)}
				{children}
			</Link>
		);
	},
);

export default Button;
