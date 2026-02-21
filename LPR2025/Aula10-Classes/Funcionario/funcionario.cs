using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Funcionario
{
    internal class funcionario
    {
        public string Nome;
        public double SalarioBruto;
        public double Imposto;


        public void Calculo()
        {
            if (SalarioBruto > 3000)
            {
                Imposto = SalarioBruto * 0.2;
            }
            else if (SalarioBruto <= 3000 && SalarioBruto > 2000)
            {
                Imposto = SalarioBruto * 0.15;
            }
            else
            {
                Imposto = SalarioBruto * 0.1;
            }
        }
        public double SalarioLiquido()
        {
            double SalarioLiquido = SalarioBruto - Imposto;
            return SalarioLiquido;
        }
        public void MostrarDados()
        {
            Console.WriteLine("Funcionario: " + Nome);
            Console.WriteLine("Salario Liquido: " + SalarioLiquido());
        }
    }
}
