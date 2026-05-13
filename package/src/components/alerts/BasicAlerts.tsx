import { Alert, AlertDescription } from "src/components/ui/alert"


const BasicAlerts = () => {
  return (
    <>
          <div className="rounded-xl dark:shadow-dark-md shadow-md bg-white dark:bg-darkgray p-6 relative w-full wrap-break-word">
          <h5 className="card-title mb-4">Alert</h5>
          <div className="grid grid-cols-12 gap-6">
            <div className="lg:col-span-6 col-span-12">
              <div className="flex flex-col gap-2">
              <Alert variant="primary" className="rounded-md">
                <AlertDescription>
                  <span className="font-medium">Primary</span> - A simple primary alert
                </AlertDescription>
              </Alert>

              <Alert variant="secondary" className="rounded-md">
                <AlertDescription>
                  <span className="font-medium">Secondary</span> A simple Secondary alert
                </AlertDescription>
              </Alert>

              <Alert variant="success" className="rounded-md">
                <AlertDescription>
                  <span className="font-medium">Success</span> A simple Success alert
                </AlertDescription>
              </Alert>

              <Alert variant="info" className="rounded-md">
                <AlertDescription>
                  <span className="font-medium">Info</span> A simple Info alert
                </AlertDescription>
              </Alert>

              <Alert variant="warning" className="rounded-md">
                <AlertDescription>
                  <span className="font-medium">Warning</span> A simple Warning alert
                </AlertDescription>
              </Alert>

              <Alert variant="error" className="rounded-md">
                <AlertDescription>
                  <span className="font-medium">Error</span> A simple Error alert
                </AlertDescription>
              </Alert>

              <Alert variant="dark" className="rounded-md">
                <AlertDescription>
                  <span className="font-medium">Dark</span> A simple Dark alert
                </AlertDescription>
              </Alert>
              </div>
            </div>
            <div className="lg:col-span-6 col-span-12">
                <div className="flex flex-col gap-2">
                <Alert variant="lightprimary" className="rounded-md">
                  <AlertDescription>
                    <span className="font-medium">Primary</span> - A simple primary alert
                  </AlertDescription>
                </Alert>

                <Alert variant="lightsecondary" className="rounded-md">
                  <AlertDescription>
                    <span className="font-medium">Secondary</span> A simple Secondary alert
                  </AlertDescription>
                </Alert>

                <Alert variant="lightsuccess" className="rounded-md">
                  <AlertDescription>
                    <span className="font-medium">Success</span> A simple Success alert
                  </AlertDescription>
                </Alert>

                <Alert variant="lightinfo" className="rounded-md">
                  <AlertDescription>
                    <span className="font-medium">Info</span> A simple Info alert
                  </AlertDescription>
                </Alert>

                <Alert variant="lightwarning" className="rounded-md">
                  <AlertDescription>
                    <span className="font-medium">Warning</span> A simple Warning alert
                  </AlertDescription>
                </Alert>

                <Alert variant="lighterror" className="rounded-md">
                  <AlertDescription>
                    <span className="font-medium">Error</span> A simple Error alert
                  </AlertDescription>
                </Alert>

                <Alert variant="lightgray" className="rounded-md">
                  <AlertDescription>
                    <span className="font-medium">Light</span> A simple Light alert
                  </AlertDescription>
                </Alert>
                </div>
            </div>
          </div>
        </div>
    </>
  )
}

export default BasicAlerts