import { AnchorHTMLAttributes, ButtonHTMLAttributes } from 'react';

type ButtonAsButton = { as?: 'button' } & ButtonHTMLAttributes<HTMLButtonElement>;
type ButtonAsLink = { as: 'a' } & AnchorHTMLAttributes<HTMLAnchorElement>;

type ButtonProps = ButtonAsButton | ButtonAsLink;
const classes =
	'py-5 px-10 rounded-[3px] bg-grey-95 text-white hover:bg-grey-75 transition-colors transition-4 inline-flex justify-center content-center gap-2 text-sm font-medium';

const Button = ({ as: Tag = 'button', className = '', children, ...rest }: ButtonProps) => {
	if (Tag === 'a') {
		return (
			<a
				className={`${classes} ${className}`}
				{...(rest as AnchorHTMLAttributes<HTMLAnchorElement>)}
			>
				{children}
			</a>
		);
	}
	return (
		<button
			className={`${classes} ${className}`}
			type="button"
			{...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}
		>
			{children}
		</button>
	);
};

export default Button;
