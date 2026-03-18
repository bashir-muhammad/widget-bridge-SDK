import { HTMLAttributes, ImgHTMLAttributes, ReactNode } from 'react';

const Avatar = ({
	children,
	className,
	...props
}: { children: ReactNode } & HTMLAttributes<HTMLDivElement>) => {
	return (
		<figure className={`flex flex-col items-center ${className ?? ''}`} {...props}>
			{children}
		</figure>
	);
};

const AvatarImage = ({
	src,
	alt,
	className,
	...props
}: { src: string; alt: string; className?: string } & ImgHTMLAttributes<HTMLImageElement>) => {
	return (
		<img
			src={src}
			alt={alt}
			className={`w-[124px] h-[124px] max-w-[124px] rounded-full object-cover ${className ?? ''}`}
			{...props}
		/>
	);
};

Avatar.Image = AvatarImage;

const AvatarCaption = ({ children, className }: { children: ReactNode; className?: string }) => {
	return (
		<figcaption className={`text-center text-sm mt-1 ${className ?? ''}`}>{children}</figcaption>
	);
};

Avatar.Caption = AvatarCaption;

export { Avatar, AvatarImage, AvatarCaption };
