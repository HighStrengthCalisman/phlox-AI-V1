export default function SavedPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold font-headline">Saved Items</h1>
        <p className="mt-2 text-muted-foreground">
          This is where your saved items would be listed.
        </p>
      </div>
       <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/30 py-24 text-center">
        <h2 className="text-xl font-headline">You have no saved items.</h2>
        <p className="mt-2 max-w-md text-muted-foreground">
          You can save items from the explore, templates, and notes pages.
        </p>
      </div>
    </div>
  );
}
