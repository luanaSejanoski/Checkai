using Checkai.Services;
using Checkai.DTOs;
using Checkai.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Authorization;

namespace Checkai.Controllers;

[ApiController]
[Route("api/[controller]")]

[Authorize]
public  class HabitosController : ControllerBase
{
    private readonly HabitoService _habitoService;

    private readonly HabitoLogService _habitoLogService;

    public HabitosController(HabitoService habitoService, HabitoLogService habitoLogService)
{
    _habitoService = habitoService;
    _habitoLogService = habitoLogService;
}

    //post para criar os habitos
    [HttpPost]
    public IActionResult Criar(CriarHabitoDto dto)
    {
        var usuarioId = int.Parse(User.FindFirst("UsuarioId")!.Value);

        var habito = _habitoService.Criar(dto, usuarioId);

        if(habito == null)
        {
            return BadRequest();
        }
       
        // Retorna 201 Created e informa a rota do hábito criado
        return CreatedAtAction(nameof(BuscarPorId), new { id = habito.Id }, habito);
    }

    //get para listar os habitos
    [HttpGet]
    public ActionResult<List<Habito>> Listar()
    {
        var usuarioId = int.Parse(User.FindFirst("UsuarioId")!.Value);

        var habitos = _habitoService.Listar(usuarioId);

        return Ok(habitos);
    }

    //get para buscar habito pelo id
    [HttpGet("{id}")]
    public ActionResult<Habito> BuscarPorId (int id)
    {
        var usuarioId = int.Parse(User.FindFirst("UsuarioId")!.Value);

        var habito = _habitoService.BuscarPorId(id, usuarioId);

        if(habito == null)
        {
            return NotFound();
        }

        return Ok(habito);
    }

    //put para alterar habito pelo id
    [HttpPut("{id}")]
    public ActionResult<Habito> AlterarPorId (int id, CriarHabitoDto dto)
    {
        var usuarioId = int.Parse(User.FindFirst("UsuarioId")!.Value);

        var habito = _habitoService.Alterar(id, dto, usuarioId);

        if(habito == null)
        {
            return NotFound();
        }

        return Ok(habito);
    }

    //delete para remover habito pelo id
    [HttpDelete("{id}")]
    public ActionResult Remover (int id)
    {
        var usuarioId = int.Parse(User.FindFirst("UsuarioId")!.Value);

        var removido = _habitoService.Remover(id, usuarioId);

        if(!removido)
        {
            return NotFound();
        }

        return NoContent();
    }

    //get para listar concluidos do dia
    [HttpGet("hoje")]
    public IActionResult ListarHoje()
    {
        var usuarioId = int.Parse(User.FindFirst("UsuarioId")!.Value);

        var resultado = _habitoService.ListarHabitosConcluidos(usuarioId);

        return Ok(resultado);
    }


    [HttpGet("maior-sequencia")]
    public IActionResult MaiorSequencia()
    {
        var usuarioId = int.Parse(User.FindFirst("UsuarioId")!.Value);

        var resultado = _habitoService.CalcularMaiorSequencia(usuarioId);

        return Ok(resultado);
    }
    

    [HttpGet("{habitoId}/sequencia")]
    public IActionResult Sequencia(int habitoId)
    {
        var usuarioId = int.Parse(User.FindFirst("UsuarioId")!.Value);

        var resultado = _habitoLogService.CalcularSequencia(habitoId, usuarioId, true);

        return Ok(resultado);
    }

    [HttpGet("todos")]
    public IActionResult ListarTodos()
    {
        var usuarioId = int.Parse(User.FindFirst("UsuarioId")!.Value);

        var habitos = _habitoService.ListarTodos(usuarioId);

        return Ok(habitos);
    }

    [HttpGet("estatisticas")]
    public IActionResult Estatisticas()
    {
        var usuarioId = int.Parse(User.FindFirst("UsuarioId")!.Value);

        var habitos = _habitoService.buscarEstatisticas(usuarioId);

        return Ok(habitos);
    }
}