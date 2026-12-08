'use client' // Error boundaries must be Client Components
import { Button, Card, CardBody, CardFooter, CardHeader } from "@nextui-org/react"
import { BiSolidError } from "react-icons/bi"

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {

  return (
    <div className="flex items-center justify-center vertical-center">
      <Card className="mx-auto w-full max-w-lg">
        <CardHeader className="flex flex-col items-center justify-center">
          <div className="flex flex-row gap-2 items-center text-secondary">
            <BiSolidError size={30} />
            <h1 className="text-3xl font-semibold ">Error</h1>
          </div>
        </CardHeader>
        <CardBody>
          <div className="break-words text-center text-danger">
            {error.message}
          </div>
        </CardBody>
      <CardFooter className="flex justify-center">
        <Button onClick={() => reset()} color="secondary" variant="bordered">
          Try again
        </Button>
      </CardFooter>
      </Card>
    </div>
  )
}