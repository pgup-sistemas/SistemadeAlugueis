import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center">
              <div className="bg-gradient-to-r from-blue-500 to-blue-700 text-white px-3 py-2 rounded-lg font-bold text-lg">
                AI Vibe
              </div>
            </div>
            <p className="text-gray-300 text-sm leading-relaxed">
              Conectando locadores e locatários através de uma plataforma moderna e segura para aluguel de imóveis, veículos, equipamentos e muito mais.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors">
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Links Rápidos</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/catalog" className="text-gray-300 hover:text-blue-400 transition-colors text-sm">
                  Catálogo de Itens
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-gray-300 hover:text-blue-400 transition-colors text-sm">
                  Sobre Nós
                </Link>
              </li>
              <li>
                <Link to="/how-it-works" className="text-gray-300 hover:text-blue-400 transition-colors text-sm">
                  Como Funciona
                </Link>
              </li>
              <li>
                <Link to="/help" className="text-gray-300 hover:text-blue-400 transition-colors text-sm">
                  Central de Ajuda
                </Link>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Categorias</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/catalog?category=imoveis" className="text-gray-300 hover:text-blue-400 transition-colors text-sm">
                  Imóveis
                </Link>
              </li>
              <li>
                <Link to="/catalog?category=veiculos" className="text-gray-300 hover:text-blue-400 transition-colors text-sm">
                  Veículos
                </Link>
              </li>
              <li>
                <Link to="/catalog?category=equipamentos" className="text-gray-300 hover:text-blue-400 transition-colors text-sm">
                  Equipamentos
                </Link>
              </li>
              <li>
                <Link to="/catalog?category=eletronicos" className="text-gray-300 hover:text-blue-400 transition-colors text-sm">
                  Eletrônicos
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Contato</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Mail className="h-4 w-4 text-blue-400" />
                <span className="text-gray-300 text-sm">contato@aivibecode.com</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="h-4 w-4 text-blue-400" />
                <span className="text-gray-300 text-sm">(11) 9999-9999</span>
              </div>
              <div className="flex items-start space-x-3">
                <MapPin className="h-4 w-4 text-blue-400 mt-0.5" />
                <span className="text-gray-300 text-sm">
                  São Paulo, SP<br />
                  Brasil
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-8 pt-8">
          <div className="flex flex-col sm:flex-row justify-between items-center">
            <div className="text-gray-400 text-sm">
              © 2024 AI Vibe Code. Todos os direitos reservados.
            </div>
            <div className="flex space-x-6 mt-4 sm:mt-0">
              <Link to="/privacy" className="text-gray-400 hover:text-blue-400 transition-colors text-sm">
                Política de Privacidade
              </Link>
              <Link to="/terms" className="text-gray-400 hover:text-blue-400 transition-colors text-sm">
                Termos de Uso
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;