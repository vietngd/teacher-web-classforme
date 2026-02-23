import clsx from "clsx";

interface LayoutProps {
  children: React.ReactNode | React.ReactElement;
  isFull?: boolean;
  zIndex?: number;
}

const MaxContent = (props: LayoutProps) => {
  const { children, isFull, zIndex } = props;
  return (
    <div
      className={clsx(
        `w-full max-w-[1280px] mx-auto xl:px-0`,
        isFull ? "px-0" : "px-4",
        zIndex && `z-[${zIndex}] relative`
      )}
    >
      {children}
    </div>
  );
};

export default MaxContent;
