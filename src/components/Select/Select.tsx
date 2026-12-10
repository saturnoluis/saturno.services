import { forwardRef, useId } from 'react';
import type { ComponentProps } from 'react';
import type { ControlSize } from '@/lib/controlSize';
import './Select.css';

type SelectProps = ComponentProps<'select'> & {
	label?: string;
	size?: ControlSize;
};

const Select = forwardRef<HTMLSelectElement, SelectProps>(function Select(
	{ label, size = 'medium', id, ...props },
	ref,
) {
	const generatedId = useId();
	const selectId = id ?? generatedId;

	const classes = ['Select', size !== 'medium' ? `Select--size-${size}` : null]
		.filter(Boolean)
		.join(' ');

	return (
		<div className={classes}>
			{label !== undefined && (
				<label className='Select__label' htmlFor={selectId}>
					{label}
				</label>
			)}
			<div className='Select__element-wrapper'>
				<select ref={ref} id={selectId} {...props} />
			</div>{' '}
		</div>
	);
});

export default Select;
