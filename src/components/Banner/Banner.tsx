import Image from "next/image";
function Banner() {
    return (
        <div className="xl:h-[230px] xl:px-[100px] px-4 py-10 w-full flex items-center  bg-[#ec6265] text-white text-start">
            <div className="w-[70%]">
                <h1 className="text-xl">¿Querés saber si una obra puede formar parte de Wikimedia Commons?  </h1>

                <p className="my-10">Nuestra <b>Calculadora de Propiedad Intelectual</b> te permite verificar si un material cultural se encuentra en el dominio público de acuerdo con la Ley de Propiedad Intelectual Argentina. 
                        Simplemente seleccioná el tipo de obra, completá los datos requeridos y obtené una orientación clara para que puedas contribuir con confianza en Wikimedia Commons, la mediateca de archivos de uso libre. 
                        Si tenés consultas específicas sobre el material que intentás subir ¡no dudes en escribirnos para que podamos brindarte ayuda personalizada!</p>
            </div>
            <div className="w-[30%] md:block hidden pl-5 xl:pl-[10%]">

                <Image src="/cultura_collage.png" alt="IMG " height={200} width={250} />


            </div>
        </div>
    )
}
export default Banner;