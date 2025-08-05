using Bhavana_Corp.Application.Interfaces;
using Microsoft.AspNetCore.Http.HttpResults;

namespace Bhavana_Corp.Infrastructure.Services
{
    public class HomeService : IHome
    {
        public async Task<string> callRbac()
        {
            return "you are granted";
        }

    }
}
