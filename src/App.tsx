import { useEffect, useState } from 'react';
import { Button } from './components/ui/button';
import { Label } from './components/ui/label';
import { Card, CardContent } from './components/ui/card';
import { RadioGroup, RadioGroupItem } from './components/ui/radio-group';
import { questions } from './assets/questions';
import { UserData } from './components/ui/data-user';
import { postDatas } from './axios/api';
import huellas from './assets/01.png'
import vive from './assets/02.png'
import tuamor from './assets/03.png'
import comencemos from './assets/04.png'
import hand from './assets/hand.png'
interface FullscreenElement extends HTMLElement {
  webkitRequestFullscreen?: () => Promise<void> | void;
  msRequestFullscreen?: () => Promise<void> | void;
  mozRequestFullScreen?: () => Promise<void> | void;
}

const App = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [webhookResponse, setWebhookResponse] = useState(null);
  const [textItem, setTextItem] = useState('');
  const [formData, setFormData] = useState({
    nombre: '',
    color: { value: '', label: '', description: '' },
    rol: { value: '', title: '', descripcion_item: '' },
    animal: { value: '', label: '', description: '' },
    sabor: { value: '', label: '', description: '' },
    cumpleanos: { value: '', label: '', description: '' },
    nacimiento: { value: '', label: '', description: '' },
  });

  const enterFullscreen = () => {
    const elem = document.documentElement as FullscreenElement;

    if (elem.requestFullscreen) {
      elem.requestFullscreen();
    } else if (elem.webkitRequestFullscreen) {
      elem.webkitRequestFullscreen();
    } else if (elem.msRequestFullscreen) {
      elem.msRequestFullscreen();
    } else if (elem.mozRequestFullScreen) {
      elem.mozRequestFullScreen();
    }
  };


  const handleStart = () => {
     enterFullscreen();
    setIsFullscreen(true);
    setCurrentStep(1);
  };

  const handleNext = async () => {
    if (currentStep === 6) {
      await handleSubmitData();
    } else {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleBack = () => {
    setCurrentStep(currentStep - 1);
  };

  const handleSubmitData = async () => {
    setIsLoading(true);
    try {
      console.log('Enviando datos al webhook:', formData);
      const response = await postDatas(formData);
      console.log('Respuesta del webhook:', response);

      setWebhookResponse(response.data.image);
      setTextItem(response.data.text)
      setCurrentStep(7);
    } catch (error) {
      console.error('Error al enviar datos:', error);
      alert('Error al procesar tus datos. Por favor intenta de nuevo.');
    } finally {
      setIsLoading(false);
    }
  };

  // prettier-ignore
  const handleFormChange = (field: string, value: string) => {
    if (field === 'nombre') {
      setFormData({ ...formData, [field]: value });
    } else {
      let selectedOption: any = null;

      switch (field) {
        case 'color':
          selectedOption = questions.colors.find(item => item.value === value);
          break;
        case 'rol':
          selectedOption = questions.rols.find(item => item.value === value);
          break;
        case 'animal':
          selectedOption = questions.animals.find(item => item.value === value);
          break;
        case 'sabor':
          selectedOption = questions.flavors.find(item => item.value === value);
          break;
        case 'cumpleanos':
          selectedOption = questions.birthdays.find(item => item.value === value);
          break;
        case 'nacimiento':
          selectedOption = questions.birthYears.find(item => item.value === value);
          break;
        default:
          break;
      }

      if (selectedOption) {
        if (field === 'rol') {
          setFormData({
            ...formData,
            [field]: {
              value: selectedOption.value,
              title: selectedOption.title,
              descripcion_item: selectedOption.descripcion_item
            }
          });
        } else {
          setFormData({
            ...formData,
            [field]: {
              value: selectedOption.value,
              label: selectedOption.label,
              description: selectedOption.description
            }
          });
        }
      }
    }
  };

  const isStepValid = () => {
    switch (currentStep) {
      case 1:
        return formData.nombre && formData.nombre.trim().length > 0;
      case 2:
        return formData.color.value !== '';
      case 3:
        return formData.animal.value !== '';
      case 4:
        return formData.sabor.value !== '';
      case 5:
        return formData.cumpleanos.value !== '';
      case 6:
        return formData.nacimiento.value !== '' && !isLoading;
      case 7:
        return false;
      default:
        return false;
    }
  };

  console.log(formData);

  if (currentStep === 0) {
    return (
      <div className="min-h-screen min-w-screen flex items-center justify-center bg-gradient-to-br bg-[#ca151c] p-4">

        <div className='max-w-lg space-y-10 flex flex-col items-center justify-center'>
          <img src={huellas} alt="" className='w-[80%]' />
          <img src={vive} alt="" className='w-[90%]' />
          <img src={tuamor} alt="" className='w-full' />
          <Button
            onClick={handleStart}
            className="p-0 h-full w-auto bg-white/0 hover:bg-white/0 focus:bg-white/0 cursor-pointer"
          >
            <img src={comencemos} alt="" className='w-[95%]' />

          </Button>

        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen min-w-screen  overflow-hidden flex justify-between items-center bg-gradient-to-br p-4" style={{ backgroundImage: `url(${hand})`, backgroundRepeat: 'no-repeat', backgroundPosition: 'center center', }}>
      <div className="max-w-4xl mx-auto">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-600">
              Paso {currentStep} de 7
            </span>
            <span className="text-sm font-medium text-gray-600">
              {Math.round((currentStep / 7) * 100)}%
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-gradient-to-r from-red-500 to-red-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${(currentStep / 7) * 100}%` }}
            ></div>
          </div>
        </div>

        <Card className="bg-[#ca151c]">
          <CardContent className="p-8 w-full">
            {/* Step 1: Form */}
            {/*// prettier-ignore*/}
            {currentStep === 1 && (
              <UserData
                formData={formData}
                // prettier-ignore
                setFormData={setFormData}
                onFormChange={handleFormChange}
              />
            )}

            {/* Step 2: Color */}
            {currentStep === 2 && (
              <div className="space-y-6 w-full">
                <div className="text-center mb-8">
                  <h2 className="text-2xl font-bold text-white uppercase mb-2">
                    ¿Cuál es tu color favorito?
                  </h2>
                </div>

                <RadioGroup
                  value={formData.color.value}
                  onValueChange={(value) => handleFormChange('color', value)}
                  className="space-y-2 grid-cols-2"
                >
                  {questions.colors.map((color) => (
                    <div
                      key={color.value}
                      className={`flex items-center col-span-1 border-none transition-all px-1 pt-2 border rounded-lg cursor-pointer bg-white  ${formData.color.value === color.value
                        ? '!bg-[#f9b62d]  border-none text-white transition-all shadow-md'
                        : 'hover:bg-gray-50 border-gray-200 transition-all'
                        }`}
                      onClick={() => handleFormChange('color', color.value)}
                    >
                      <RadioGroupItem value={color.value} id={color.value} hidden />
                      <Label htmlFor={color.value} className="flex-1 cursor-pointer">
                        <div className="flex items-center space-x-3">
                          <span className="text-2xl">{color.label.split(' ')[0]}</span>
                          <span className="font-medium">{color.label.substring(3)}</span>
                        </div>
                      </Label>
                    </div>
                  ))}
                </RadioGroup>
              </div>
            )}

            {/* Step 3: Animal */}
            {currentStep === 3 && (
              <div className="space-y-6 w-full">
                <div className="text-center mb-8">
                  <h2 className="text-2xl font-bold text-white uppercase mb-2">
                    ¿Con qué animal te sientes más identificado?
                  </h2>
                  {/**       <p className="text-gray-600">
                    Elige el animal que mejor representa tu personalidad
                  </p> */}
                </div>

                <RadioGroup
                  value={formData.animal.value}
                  onValueChange={(value) => handleFormChange('animal', value)}
                  className="space-y-2 grid-cols-2"
                >
                  {questions.animals.map((animal) => (
                    <div
                      key={animal.value}
                      className={`flex items-center col-span-1 border-none transition-all px-1 pt-2 border rounded-lg cursor-pointer bg-white  ${formData.animal.value === animal.value
                        ? '!bg-[#f9b62d]  border-none text-white transition-all shadow-md'
                        : 'hover:bg-gray-50 border-gray-200 transition-all'
                        }`}
                      onClick={() => handleFormChange('animal', animal.value)}
                    >
                      <RadioGroupItem value={animal.value} id={animal.value} hidden className='hidden' />
                      <Label htmlFor={animal.value} className="flex-1 cursor-pointer">
                        <div className="flex items-center space-x-3">
                          <span className="text-2xl">{animal.label.split(' ')[0]}</span>
                          <span className="font-medium">{animal.label.substring(3)}</span>
                        </div>
                      </Label>
                    </div>
                  ))}
                </RadioGroup>
              </div>
            )}

            {/* Step 4: Flavor */}
            {currentStep === 4 && (
              <div className="space-y-6">
                <div className="text-center mb-8">
                  <h2 className="text-2xl font-bold text-white uppercase mb-2">
                    ¿Cuál es tu sabor preferido?
                  </h2>
                </div>

                <RadioGroup
                  value={formData.sabor.value}
                  onValueChange={(value) => handleFormChange('sabor', value)}
                  className="space-y-2 grid grid-cols-2"
                >
                  {questions.flavors.map((flavor) => (
                    <div
                      key={flavor.value}
                      className={`flex items-center col-span-1 border-none transition-all px-1 pt-2 border rounded-lg cursor-pointer bg-white  ${formData.sabor.value === flavor.value
                        ? '!bg-[#f9b62d]  border-none text-white transition-all shadow-md'
                        : 'hover:bg-gray-50 border-gray-200 transition-all'
                        }`}
                      onClick={() => handleFormChange('sabor', flavor.value)}
                    >
                      <RadioGroupItem value={flavor.value} id={flavor.value} hidden className='hidden' />
                      <Label htmlFor={flavor.value} className="flex-1 cursor-pointer">
                        <div className="flex items-center space-x-3">
                          <span className="text-2xl">{flavor.label.split(' ')[0]}</span>
                          <span className="font-medium">{flavor.label.substring(3)}</span>
                        </div>
                      </Label>
                    </div>
                  ))}
                </RadioGroup>
              </div>
            )}

            {/* Step 5: Birthday */}
            {currentStep === 5 && (
              <div className="space-y-6">
                <div className="text-center mb-8">
                  <h2 className="text-2xl font-bold text-white uppercase mb-2">
                    ¿Cuándo es tu cumpleaños?
                  </h2>
                </div>

                <RadioGroup
                  value={formData.cumpleanos.value}
                  onValueChange={(value) => handleFormChange('cumpleanos', value)}
                  className="space-y-2 grid-cols-3"
                >
                  {questions.birthdays.map((birthday) => (
                    <div
                      key={birthday.value}
                      className={`flex items-center tex-[10px] text-center col-span-1 border-none transition-all  px-2 py-3 pb-2 border rounded-lg cursor-pointer bg-white  ${formData.cumpleanos.value === birthday.value
                        ? '!bg-[#f9b62d]  border-none text-white transition-all shadow-md'
                        : 'hover:bg-gray-50 border-gray-200 transition-all'
                        }`}
                      onClick={() => handleFormChange('cumpleanos', birthday.value)}
                    >
                      <RadioGroupItem value={birthday.value} id={birthday.value} hidden className='hidden' />
                      <Label htmlFor={birthday.value} className="flex-1 cursor-pointer">
                        <div className="font-medium">{birthday.label}</div>
                      </Label>
                    </div>
                  ))}
                </RadioGroup>
              </div>
            )}

            {/* Step 6: Birth Year */}
            {currentStep === 6 && (
              <div className="space-y-6">
                <div className="text-center mb-8">
                  <h2 className="text-2xl font-bold text-white uppercase mb-2">
                    ¿En qué intervalo de año es tu nacimiento?
                  </h2>
                </div>

                <RadioGroup
                  value={formData.nacimiento.value}
                  onValueChange={(value) => handleFormChange('nacimiento', value)}
                  className="space-y-2"
                >
                  {questions.birthYears.map((year) => (
                    <div
                      key={year.value}
                      className={`flex items-center tex-[10px] text-center col-span-1 border-none transition-all  px-2 py-3 pb-2 border rounded-lg cursor-pointer bg-white  ${formData.nacimiento.value === year.value
                        ? '!bg-[#f9b62d]  border-none text-white transition-all shadow-md'
                        : 'hover:bg-gray-50 border-gray-200 transition-all'
                        }`}
                      onClick={() => handleFormChange('nacimiento', year.value)}
                    >
                      <RadioGroupItem value={year.value} id={year.value} hidden className='hidden' />
                      <Label htmlFor={year.value} className="flex-1 cursor-pointer">
                        <div className="font-medium">{year.label}</div>
                      </Label>
                    </div>
                  ))}
                </RadioGroup>
              </div>
            )}

            {/* Step 7: Results */}
            {currentStep === 7 && (
              isLoading ? ('cargando') :
                <>
                  <p className='text-white text-[10px] pb-3'>{textItem}</p>
                  <img
                    src={`data:image/png;base64,${webhookResponse}`}
                    alt={`Avatar de ${formData.nombre}`}
                    className="w-98 h-98 rounded-lg p-0 mx-auto shadow-lg object-cover"
                  />
                </>
            )}

            {/* Navigation */}
            {
              currentStep === 7 ?
                <div className='flex justify-center mt-4'><Button
                  onClick={() => window.location.reload()}
                  className='bg-white text-black pt-3'>NUEVO TEST</Button></div>
                : (
                  <>
                    <div className="flex justify-between items-center pt-6">
                      <Button
                        onClick={handleBack}
                        variant="outline"
                        disabled={currentStep === 1 || isLoading}
                        style={{ borderRadius: '8px 0px 8px 8px' }}
                        className='pt-3 uppercase px-6 h-auto shadow-none cursor-pointer'
                      >
                        ← Anterior
                      </Button>

                      <Button
                        onClick={handleNext}
                        disabled={!isStepValid() || isLoading}
                        className="uppercase pt-3 px-6 h-auto bg-white hover:bg-white/90 text-black disabled:bg-white/40 disabled:cursor-not-allowed shadow-none cursor-pointer"
                        style={{ borderRadius: '0px 8px 8px 8px' }}
                      >
                        {isLoading ? (
                          'Cargando...'
                        ) : (
                          currentStep === 6 ? 'Finalizar' : 'Siguiente →'
                        )}
                      </Button>
                    </div>
                  </>
                )
            }
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default App;