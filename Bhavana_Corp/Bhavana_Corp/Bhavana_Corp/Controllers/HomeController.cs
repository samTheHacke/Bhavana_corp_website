using Bhavana_Corp.Application.Interfaces;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace Bhavana_Corp.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class HomeController : ControllerBase
    {
        private IHome home;
        public HomeController(IHome _HomeService) { }

        [Authorize(Roles = "Admin,Editor")]
        [HttpGet("RBAC")]
        public async Task<IActionResult> RBAC()
        {
           var res = await home.callRbac();
            return Ok(res);
        }

    }
}
