import AppLogoIcon from '@/components/app-logo-icon';

export default function AppLogo() {
    return (
        <>
            <div className="flex size-9 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground shadow-sm shadow-sidebar-primary/10">
                <AppLogoIcon className="size-4.5 fill-current text-white dark:text-black" />
            </div>
            <div className="grid flex-1 text-left leading-tight">
                <span className="truncate text-sm font-semibold tracking-tight">
                    Valeo WMS
                </span>
                <span className="truncate text-[11px] text-muted-foreground">
                    Warehouse operations
                </span>
            </div>
        </>
    );
}
