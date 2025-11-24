using Chat.Hubs.Interfaces;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.SignalR;
using System.Security.Claims;

namespace Chat.Hubs
{
    [Authorize]
    public class ChatHub: Hub<IChatHub>
    {
        public override async Task OnConnectedAsync()
        {
            string username = Context.User.FindFirst(ClaimTypes.Name)!.Value;
            string id = Context.User.FindFirst(ClaimTypes.Sid)!.Value;
            Console.WriteLine($"Un client {username} s'est connecté!");

            await base.OnConnectedAsync();

            // Envoyer un message à tous les autres clients
            await Clients.Others.NewClientArrived(id, username); // evenement fortement typé
            //await Clients.Others.Invoke("NewClientArrived", id, username); // evenement non typé
        }


        public async Task SendChatMessage(string message)
        {
            string username = Context.User.FindFirst(ClaimTypes.Name)!.Value;
            Console.WriteLine($"Un client {username} a dit: {message}.");

            // Transmet le message à tous les clients connectés
            await Clients.All.ReceiveChatMessage(username, message);
        }
    }
}
