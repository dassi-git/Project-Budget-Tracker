using Microsoft.EntityFrameworkCore;
using ProjectBudgetTracker.Data.Models;

namespace ProjectBudgetTracker.Data
{
    public class ApplicationDbContext : DbContext
    {
        public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options)
            : base(options)
        {
        }

        public DbSet<Project> Projects { get; set; } = null!;
    }
}