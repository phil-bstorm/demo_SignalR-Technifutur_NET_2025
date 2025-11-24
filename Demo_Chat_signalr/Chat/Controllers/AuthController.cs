using Chat.Dtos;
using Chat.Models;
using Chat.Services.Interfaces;
using Microsoft.AspNetCore.Mvc;

namespace Chat.Controllers
{
    [ApiController]
    [Route("[controller]")]
    public class AuthController: ControllerBase
    {
        private readonly IAuthService _authService;

        public AuthController(IAuthService authService) {
            _authService = authService;
        }
    
        [HttpPost("login")]
        public IActionResult Login([FromBody] LoginForm loginForm)
        {
            Utilisateur user = new Utilisateur() {
                Id = new Guid().ToString(),
                Username = loginForm.Username,
            };

            string token = _authService.GenerateToken(user);

            return Ok(new { token });
        }
    }
}
