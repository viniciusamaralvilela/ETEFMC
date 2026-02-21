using Triangulo;

Console.WriteLine("Digite o valor da base e da altura de um triângulo.");
Console.Write("Base: ");
double b = Convert.ToDouble(Console.ReadLine());
Console.Write("Altura: ");
double h = Convert.ToDouble(Console.ReadLine());
retangulo r = new retangulo();
r.Base = b;
r.Altura = h;
Console.WriteLine("Área do triângulo: " + r.area());
Console.WriteLine("Perímetro do triângulo: " + r.perimetro());