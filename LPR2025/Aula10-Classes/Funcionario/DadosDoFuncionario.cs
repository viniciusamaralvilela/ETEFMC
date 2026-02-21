using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Funcionario
{
    internal class DadosDoFuncionario
    {
        public string nome;
        public double salario;
        public double imposto;

        public double SalarioLiquido()
        {
            if (salario > 3000)
            {
                return salario - (imposto + (salario * 0.2));
            }
            else if (salario <= 3000 && salario > 2000)
            {
                return salario - (imposto + (salario * 0.15));
            }
            else
            {
                return salario - imposto;
            }
        }
    }
}
