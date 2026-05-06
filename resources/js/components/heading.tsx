export default function Heading({
    title,
    description,
    variant = 'default',
}: {
    title: string;
    description?: string;
    variant?: 'default' | 'small';
}) {
    return (
        <header className={variant === 'small' ? 'space-y-1' : 'space-y-1'}>
            <h2
                className={
                    variant === 'small'
                        ? 'text-base font-medium tracking-tight'
                        : 'text-2xl font-semibold tracking-tight text-balance md:text-3xl'
                }
            >
                {title}
            </h2>
            {description && (
                <p className="max-w-2xl text-sm leading-6 text-muted-foreground">
                    {description}
                </p>
            )}
        </header>
    );
}
