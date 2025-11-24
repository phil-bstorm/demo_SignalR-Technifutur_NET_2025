namespace Chat.Hubs.Interfaces
{
    public interface IChatHub
    {
        public Task NewClientArrived(string userId, string username);
        public Task ReceiveChatMessage(string username, string message);
    }
}
