import { useState } from 'react';
import type { ChangeEvent } from 'react';
import { Button } from './button';
import { Input } from './input';
import { Label } from './label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './select';
import { questions } from '../../assets/questions';




interface VirtualKeyboardProps {
  onKeyPress: (key: string) => void;
  onBackspace: () => void;
  onSpace: () => void;
  onAccept: () => void;
  isVisible: boolean;
}

interface UserDataProps {
  formData: any;
  setFormData: any;
  onFormChange?: (field: string, value: string) => void; // Nueva prop opcional
}

// Componente del Teclado Virtual Responsive
const VirtualKeyboard: React.FC<VirtualKeyboardProps> = ({
  onKeyPress,
  onBackspace,
  onSpace,
  onAccept,
  isVisible
}) => {
  const letters: string[][] = [
    ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'],
    ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L', 'Ñ'],
    ['Z', 'X', 'C', 'V', 'B', 'N', 'M']
  ];

  if (!isVisible) return null;

  return (
    <div className="mt-4 p-2 sm:p-4 bg-red-100 rounded-lg border w-full max-w-2xl mx-auto fixed bottom-0 left-1/2 transform -translate-x-1/2 z-100">
      <div className="space-y-1 sm:space-y-2">
        {letters.map((row, rowIndex) => (
          <div key={rowIndex} className="flex justify-center gap-0.5 sm:gap-1 md:gap-2">
            {row.map((letter) => (
              <Button
                key={letter}
                variant="outline"
                className="
                  flex-1 max-w-[2.5rem] sm:max-w-[3rem] md:max-w-none
                  flex items-center justify-center
                  text-xs sm:text-sm md:text-base
                  font-medium 
                  hover:bg-white/70 
                  active:bg-white/80
                  transition-colors
                  min-w-0
                  h-auto
                  px-1
                  cursor-pointer
                  pt-2 pb-1
                "
                onClick={() => onKeyPress(letter)}
              >
                {letter}
              </Button>
            ))}
          </div>
        ))}

        {/* Fila de controles */}
        <div className="flex justify-center gap-2 sm:gap-4 mt-2 sm:mt-3">
          <Button
            variant="outline"
            className="
              flex-1 max-w-[5rem] sm:max-w-[6rem] md:max-w-[8rem]
              h-8 sm:h-10 md:h-12
              text-xs sm:text-sm md:text-base
              hover:bg-red-100 
              active:bg-red-200
              transition-colors
              px-2 sm:px-4
            "
            onClick={onBackspace}
          >
            <span className="hidden sm:inline">← Borrar</span>
            <span className="sm:hidden">←</span>
          </Button>

          <Button
            variant="outline"
            className="
              flex-1 max-w-[5rem] sm:max-w-[6rem] md:max-w-[8rem]
              h-8 sm:h-10 md:h-12
              text-xs sm:text-sm md:text-base
              hover:bg-red-100 
              active:bg-red-200
              transition-colors
              px-2 sm:px-4
            "
            onClick={onSpace}
          >
            <span className="hidden sm:inline">Espacio</span>
            <span className="sm:hidden">␣</span>
          </Button>

          <Button
            variant="outline"
            className="
              flex-1 max-w-[5rem] sm:max-w-[6rem] md:max-w-[8rem]
              h-8 sm:h-10 md:h-12
              text-xs sm:text-sm md:text-base
              hover:bg-red-100 
              active:bg-red-200
              transition-colors
              px-2 sm:px-4
            "
            onClick={onAccept}
          >
            <span className="hidden sm:inline">✓ Aceptar</span>
            <span className="sm:hidden">✓ Aceptar</span>
          </Button>
        </div>
      </div>
    </div>
  );
};

export const UserData: React.FC<UserDataProps> = ({ formData, setFormData, onFormChange }) => {
  const [activeField, setActiveField] = useState<string | null>(null);
  const [showKeyboard, setShowKeyboard] = useState<boolean>(false);

  const handleFormChange = (field: string, value: string): void => {
    // Si se proporciona onFormChange, usarla (viene de App.tsx)
    if (onFormChange) {
      onFormChange(field, value);
    } else {
      // Fallback al método original
      setFormData({ ...formData, [field]: value });
    }
  };

  const handleInputFocus = (fieldName: string): void => {
    setActiveField(fieldName);
    setShowKeyboard(true);
  };

  const handleKeyPress = (key: string): void => {
    if (activeField) {
      const currentValue = formData[activeField] || '';
      // Si es un número, mantenerlo como número, si es letra convertir a minúscula
      const newChar = /\d/.test(key) ? key : key.toLowerCase();
      const newValue = currentValue + newChar;
      handleFormChange(activeField, newValue);
    }
  };

  const handleBackspace = (): void => {
    if (activeField) {
      const currentValue = formData[activeField] || '';
      const newValue = currentValue.slice(0, -1);
      handleFormChange(activeField, newValue);
    }
  };

  const handleSpace = (): void => {
    if (activeField) {
      const currentValue = formData[activeField] || '';
      const newValue = currentValue + ' ';
      handleFormChange(activeField, newValue);
    }
  };

  const handleAccept = (): void => {
    setShowKeyboard(false);
    setActiveField(null);
  };

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>): void => {
    handleFormChange('nombre', e.target.value);
  };

  return (
    <div className="space-y-6 w-full">
      <div className="text-center mb-8">
        <h2 className="text-2xl sm:text-3xl font-bold text-white uppercase mb-2">
          Cuéntanos sobre ti
        </h2>
        <p className="text-sm sm:text-base text-white">
          Información básica para conocerte mejor
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 max-w-md mx-auto">
        <div>
          <Label htmlFor="nombre" className="text-sm font-medium text-white">
            Nombre
          </Label>
          <Input
            id="nombre"
            value={formData.nombre || ''}
            onChange={handleInputChange}
            onFocus={() => handleInputFocus('nombre')}
            placeholder="Tu nombre"
            className="mt-1 pt-2 text-base sm:text-sm uppercase bg-white flex flex-col items-center"
            readOnly={showKeyboard && activeField === 'nombre'}
          />
        </div>
        <div>
          <Label htmlFor="nombre" className="text-sm font-medium text-white">
            Rol
          </Label>
          <Select
            value={formData.rol?.value || ''}
            onValueChange={(value) => handleFormChange('rol', value)}
          >
            <SelectTrigger className="w-full bg-white cursor-pointer pt-3">
              <SelectValue placeholder="ELIGUE TU ROL" className='bg-white uppercase cursor-pointer' />
            </SelectTrigger>
            <SelectContent className='bg-white w-74'>
              {questions.rols.map((rol) => (
                <SelectItem key={rol.value} value={rol.value}>{rol.title}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Teclado Virtual */}
      <VirtualKeyboard
        onKeyPress={handleKeyPress}
        onBackspace={handleBackspace}
        onSpace={handleSpace}
        onAccept={handleAccept}
        isVisible={showKeyboard}
      />
    </div>
  );
};