using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using ProjectBudgetTracker.Data;
using ProjectBudgetTracker.Data.Models;
using ProjectBudgetTracker.Data.Dtos;

namespace WebApplication1.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class ProjectsController : ControllerBase
    {
        private readonly ApplicationDbContext _db;

        public ProjectsController(ApplicationDbContext db)
        {
            _db = db;
        }

        // GET: api/projects
        [HttpGet]
        public async Task<ActionResult<IEnumerable<Project>>> GetAll()
        {
            var projects = await _db.Projects.AsNoTracking().ToListAsync();
            return Ok(projects);
        }

        // GET: api/projects/overruns
        [HttpGet("overruns")]
        public async Task<ActionResult<IEnumerable<Project>>> GetOverruns()
        {
            var overruns = await _db.Projects
                .AsNoTracking()
                .Where(p => p.UsedBudget > p.TotalBudget)
                .ToListAsync();

            return Ok(overruns);
        }

        // PUT: api/projects/{id}/addExpense
        // Body: { "amount": 123.45 }
        [HttpPut("{id}/addExpense")]
        public async Task<ActionResult<Project>> AddExpense(int id, [FromBody] AddExpenseDto dto)
        {
            if (!ModelState.IsValid)
                return BadRequest(ModelState);

            var project = await _db.Projects.FindAsync(id);
            if (project == null)
                return NotFound();

            project.UsedBudget += dto.Amount;

            try
            {
                var saved = await _db.SaveChangesAsync();
                if (saved <= 0)
                    return StatusCode(500, "No changes were saved to the database.");
            }
            catch (DbUpdateConcurrencyException)
            {
                return Conflict("Concurrency error saving project.");
            }

            // Re-query the persisted project (no tracking) to ensure computed columns and persisted values are returned
            var updated = await _db.Projects.AsNoTracking().FirstOrDefaultAsync(p => p.Id == id);
            return Ok(updated);
        }
    }
}