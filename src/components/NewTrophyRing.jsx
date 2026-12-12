function NewTrophyRing({ title, IconComponent }) {
  return (
    <div className="min-w-20 flex flex-col items-center justify-center">
      <IconComponent
        className="h-7 w-7 text-primary bg-background rounded-full p-1  ring-1 ring-primary ring-inset"
        strokeWidth={2}
      />
      <h3 className="font-medium text-xs text-primary">{title}</h3>
    </div>
  );
}

export default NewTrophyRing;
