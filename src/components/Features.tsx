interface Feature {
    title: string;
    description: string;
    iconUrl: string;
}

const features: Feature[] = [
    {
        title: "Access your files, anywhere",
        description: "The ability to use a smartphone, tablet, or computer to access your account means your files follow you everywhere",
        iconUrl: '/public/images/icon-access-anywhere.svg'
    },
    {
        title: "Access your files, anywhere",
        description: "The ability to use a smartphone, tablet, or computer to access your account means your files follow you everywhere",
        iconUrl: '/public/images/icon-security.svg'
    },
    {
        title: "Access your files, anywhere",
        description: "The ability to use a smartphone, tablet, or computer to access your account means your files follow you everywhere",
        iconUrl: '/public/images/icon-collaboration.svg'
    },
    {
        title: "Store any of file",
        description: "The ability to use a smartphone, tablet, or computer to access your account means your files follow you everywhere",
        iconUrl: '/public/images/icon-any-file.svg'
    }
]
export const Features = () => {
  return (
    <div className="flex flex-col gap-20 mt-[140px]">
          {
              features.map(({title, description, iconUrl}: Feature) => (
          <div className="flex flex-col items-center text-center">
                      <img src={iconUrl} alt={title} />
                      
                      <div>
                          <h3 className="font-bold mb-2">{title}</h3>
                          <p>{ description}</p>
                      </div>
          </div>
          
              ))
          }
    </div>
  )
}

