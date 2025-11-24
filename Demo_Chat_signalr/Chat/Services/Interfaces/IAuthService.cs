using Chat.Models;

namespace Chat.Services.Interfaces
{
    public interface IAuthService
    {
        public string GenerateToken(Utilisateur user);
    }
}
