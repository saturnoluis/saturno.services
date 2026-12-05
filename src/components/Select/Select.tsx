import { forwardRef } from 'react';
import type { ComponentProps } from 'react';
import type { ControlSize } from '@/lib/controlSize';
import './Select.css';

type SelectProps = ComponentProps<'select'> & {
	label?: string;
	size?: ControlSize;
};

const Select = forwardRef<HTMLSelectElement, SelectProps>(function Select(
	{ label, size = 'medium', ...props },
	ref,
) {
	const classes = ['Select', size !== 'medium' ? `Select--size-${size}` : null]
		.filter(Boolean)
		.join(' ');

	return (
		<div className={classes}>
			{label !== undefined && (
				<span className='Select__label'>{label}</span>
			)}
			<div className='Select__element-wrapper'>
				<select ref={ref} {...props} />
			</div>{' '}
		</div>
	);
});

export default Select;
