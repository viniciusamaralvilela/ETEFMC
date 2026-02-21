using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Triangulo
{
    internal class retangulo
    {
        public double Altura;
        public double Base;

        public double area()
        {
            return Altura * Base;
        }
        public double perimetro()
        {
            return 2 * (Altura + Base);
        }
    }
}
