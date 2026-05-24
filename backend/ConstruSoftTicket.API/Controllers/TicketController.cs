using ConstruSoftTicket.Application.DTOs;
using ConstruSoftTicket.Application.Interfaces;
using Microsoft.AspNetCore.Mvc;

namespace ConstruSoftTicket.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class TicketController : ControllerBase
{
    private readonly ITicketService ticketService;

    public TicketController(ITicketService ticketService)
    {
        this.ticketService = ticketService;
    }

    [HttpPost]
    public IActionResult Crear([FromBody] CreateTicketDto dto)
    {
<<<<<<< HEAD
        if (!ModelState.IsValid)
        {
            return BadRequest(ModelState);
        }

        ticketService.CrearTicket(dto);

        return Ok(new
        {
            mensaje = "Ticket registrado correctamente."
        });
=======
        ticketService.CrearTicket(dto);
        return Ok (new {mensaje = "Ticket registrado correctamente."});
>>>>>>> 5c77d892771769451cdf2fa3a21de466f35469fc
    }
}