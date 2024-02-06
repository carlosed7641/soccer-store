export const ErrorMessage = ({ message }: { message : string }) => {
  return (
    <p className="text-[color:var(--error)] text-sm pt-1">{message}</p>
  )
}
