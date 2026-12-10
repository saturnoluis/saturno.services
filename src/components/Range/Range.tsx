import { forwardRef, useId } from 'react';
import type { ComponentProps } from 'react';
import './Range.css';

type RangeProps = ComponentProps<'input'> & {
	label?: string;
};

const Range = forwardRef<HTMLInputElement, RangeProps>(function Range(
	{ label, disabled, id, ...props },
	ref,
) {
	const generatedId = useId();
	const inputId = id ?? generatedId;

	return (
		<div className={`Range${disabled ? ' Range--disabled' : ''}`}>
			{label !== undefined && (
				<label className='Range__label' htmlFor={inputId}>
					{label}
				</label>
			)}
			<div className='Range__element-wrapper'>
				<input
					ref={ref}
					id={inputId}
					type='range'
					disabled={disabled}
					{...props}
				/>
			</div>
		</div>
	);
});

export default Range;
