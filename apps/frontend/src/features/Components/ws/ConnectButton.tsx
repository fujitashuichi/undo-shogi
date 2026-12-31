import { AppButton } from "@/components/AppButton";
import { useSocket } from "@/features/contexts/ws/contexts/socketCtx";

export function ConnectButton() {
  const { createNewConnection } = useSocket();

  return (
    <AppButton variant="primary" onClick={createNewConnection}>
      connect
    </AppButton>
  )
}
