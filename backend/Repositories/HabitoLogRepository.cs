// Repository: responsável pelo acesso e manipulação dos dados no banco.

using Checkai.Data;
using Checkai.Models;
using Microsoft.EntityFrameworkCore;
using SQLitePCL;

namespace Checkai.Repositories;

public class HabitoLogRepository
{
    private readonly AppDbContext _context;
    

    public HabitoLogRepository (AppDbContext context)
    {
        _context = context;
    }
   
    //Criar habito
    public HabitoLog Criar (HabitoLog habitoLog)
    {
        _context.HabitoLogs.Add(habitoLog);
        _context.SaveChanges();

        return habitoLog;
    }

    public List<HabitoLog> ListarPorHabito(int habitoId, int usuarioId)
    {
         var logs = _context.HabitoLogs
        .Where(h => h.HabitoId == habitoId && h.UsuarioId == usuarioId)
        .Include(h => h.Habito)
        .ToList();

         return logs;
    }

    public List<HabitoLog> ListarConcluidosHoje(int usuarioId)
    {
        var logs = _context.HabitoLogs
        .Where(h => h.Data.Date == DateTime.Now.Date && h.Concluido && h.UsuarioId == usuarioId)
        .Include(h => h.Habito)
        .ToList();

        return logs;
    }

    public HabitoLog? RemoveConcluido(int habitoId, int usuarioId)
    {
        var log = _context.HabitoLogs
        .Where(h => h.HabitoId == habitoId &&
                h.Data.Date == DateTime.Now.Date &&
                h.Concluido &&
                h.UsuarioId == usuarioId)
        .FirstOrDefault();

        if(log == null)
        {
            return null;
        }
        
       _context.HabitoLogs.Remove(log);
       _context.SaveChanges();

       return log;

    }

    public int ListarMetasConcluidas(int usuarioId)
    {
        var diasRegistrados = _context.HabitoLogs
        .Where(h => h.Concluido && h.UsuarioId == usuarioId)
        .Select(h => h.Data.Date)
        .Distinct()
        .Count();

        return diasRegistrados;
    }
}


