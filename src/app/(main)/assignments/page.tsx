export default function AssignmentsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold font-headline">Assignments</h1>
        <p className="mt-2 text-muted-foreground">
          This is where your assignments would be listed.
        </p>
      </div>
      <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/30 py-24 text-center">
        <h2 className="text-xl font-headline">No assignments yet!</h2>
        <p className="mt-2 max-w-md text-muted-foreground">
          Once you enroll in a course, your assignments will appear here.
        </p>
      </div>
    </div>
  );
}
