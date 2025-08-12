import {
  Box,
  Heading,
  Text,
  Button,
  VStack,
  Input,
  Textarea,
  useToast,
  Flex,
  Image,
  HStack,
  flexbox,
  FormControl,
  FormLabel,
} from "@chakra-ui/react";
import { useState, useEffect } from "react";
import API from "../api/axios";
import { useParams } from "react-router-dom";

export default function Dashboard() {
  const [user, setUser] = useState(null);
  const [bio, setBio] = useState("");
  const [projects, setProjects] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [projectUrl, setProjectUrl] = useState("");
  const toast = useToast();

  const [phone, setPhone] = useState("");
  const [academicAchievements, setAcademicAchievements] = useState("");
  const [technicalSkills, setTechnicalSkills] = useState("");
  const [positionsOfResponsibility, setPositionsOfResponsibility] =
    useState("");
  const [extraCurricular, setExtraCurricular] = useState("");
  const [otherInformation, setOtherInformation] = useState("");
  const [socialLinks, setSocialLinks] = useState([]);
  const [showBox, setShowBox] = useState(false);
  const [showBox1, setShowBox1] = useState(false);
  const [showProject, setShowProject] = useState(false);

  // Load user from localStorage
  useEffect(() => {
    const stored = localStorage.getItem("userInfo");
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        if (parsed?.user) setUser(parsed.user);
      } catch (err) {
        console.error("Error parsing userInfo:", err);
      }
    }
  }, []);

  // Always fetch projects on mount
  useEffect(() => {
    API.get("/api/portfolio")
      .then((res) => setProjects(res.data))
      .catch((err) => {
        console.error(err);
        toast({
          title: "Failed to load projects",
          status: "error",
        });
      });
  }, []);

  const openAddProject = () => {
    setShowBox((prevState) => !prevState);
    setTitle("");
    setDescription("");
    setProjectUrl("");
  };

  const openChangeDetails = () => {
    setShowBox1((prevState) => !prevState);
  };

  // Add project
  const addProject = async () => {
    if (!title || !description) {
      toast({ title: "Please fill title and description", status: "warning" });
      return;
    }
    try {
      const res = await API.post("/api/portfolio", {
        title,
        description,
        projectUrl,
      });
      setProjects([res.data, ...projects]);
      setTitle("");
      setDescription("");
      setProjectUrl("");
      toast({ title: "Project added", status: "success" });
    } catch (err) {
      toast({ title: "Error adding project", status: "error" });
    }
  };

  const deleteProject = async (id) => {
    if (!window.confirm("Delete this project?")) return;
    try {
      await API.delete(`/api/portfolio/${id}`);
      setProjects(projects.filter((p) => p._id !== id));
      toast({ title: "Project deleted", status: "success" });
    } catch (err) {
      console.error("Delete error:", err.response?.data || err.message);
      toast({
        title: "Error deleting project",
        description: err.response?.data?.message || err.message,
        status: "error",
      });
    }
  };

  const handleSocialLinkChange = (index, field, value) => {
    const updatedLinks = [...socialLinks];
    updatedLinks[index][field] = value;
    setSocialLinks(updatedLinks);
  };

  const addSocialLink = () => {
    setSocialLinks([...socialLinks, { platform: "", url: "" }]);
  };

  const removeSocialLink = (index) => {
    setSocialLinks(socialLinks.filter((_, i) => i !== index));
  };

  const saveResumeDetails = async () => {
    try {
      await API.put("/api/users/update", {
        bio,
        phone,
        academicAchievements,
        technicalSkills,
        positionsOfResponsibility,
        extraCurricular,
        otherInformation,
        socialLinks,
      });
      toast({ title: "Resume details updated", status: "success" });
    } catch (err) {
      console.error("Error details:", err.response?.data || err.message);
      toast({
        title: err.response?.data?.message || "Error updating details",
        status: "error",
      });
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("userInfo");
    window.location.href = "/";
  };

  const showProjectFunction = () => {
    setShowProject(!showProject);
  };

  return (
    <Box maxW="900px" mx="auto" py={8}>
      <Flex justify="space-between" align="center" mb={4}>
        <Heading fontFamily={"Baloo Bhai 2"}>Dashboard</Heading>
        <HStack spacing={2}>
          <Button
            // mt={4}
            colorScheme="teal"
            onClick={() => (window.location.href = `/u/${user?.username}`)}
          >
            View Your Portfolio
          </Button>
          <Button colorScheme="red" onClick={handleLogout}>
            Logout
          </Button>
        </HStack>
      </Flex>

      <Image pb={2} src={user?.pic} boxSize="120px" borderRadius="full" />
      <Text fontSize="2xl" mt={4}>
        Welcome, {user?.name || "user"}
      </Text>

      <Box display="flex" justifyContent="space-between" p={4}>
        <Button mt={4} colorScheme="teal" onClick={openAddProject}>
          {showBox ? "Hide Add New Project" : "Add New Project"}
        </Button>

        <Button mt={4} colorScheme="teal" onClick={openChangeDetails}>
          {showBox1 ? "Hide Edit Personal Details" : "Edit Personal Details"}
        </Button>
      </Box>

      {/* Add Project Form */}
      {showBox && (
        <Box
          bg="white"
          mb={3}
          w="100%"
          p={4}
          borderRadius="lg"
          borderWidth="1px"
        >
          <Box>
            <Heading size="md" fontFamily="Baloo Bhai 2">
              Add Project
            </Heading>
            <VStack spacing={3} mt={3}>
              <FormControl>
                <FormLabel>Title</FormLabel>
                <Input
                  placeholder="example: WeTalk - Realtime Chat Application"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                />
              </FormControl>
              <FormControl>
                <FormLabel>Description</FormLabel>
                <Textarea
                  placeholder="example: A real-time MERN chat application built with MongoDB, Express.js, React.js, and Node.js, integrated with Socket.IO for instant one-on-one and group messaging. Features include real-time notifications, typing indicators, read receipts, secure JWT authentication, and responsive UI for seamless communication across devices"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                />
              </FormControl>

              <FormControl>
                <FormLabel>Project URL</FormLabel>

                <Input
                  placeholder="example: https://wetalk-hnu3.onrender.com"
                  value={projectUrl}
                  onChange={(e) => setProjectUrl(e.target.value)}
                />
              </FormControl>
              <Button w="100%" colorScheme="blue" onClick={addProject}>
                Add Project
              </Button>
            </VStack>
          </Box>
        </Box>
      )}

      {/* Edit Personal Details */}
      {showBox1 && (
        <Box
          mb={3}
          bg="white"
          w="100%"
          p={4}
          borderRadius="lg"
          borderWidth="1px"
        >
          <Box mt={3}>
            <Heading size="md" fontFamily="Baloo Bhai 2">
              Personal Details
            </Heading>
            <VStack spacing={3} mt={3} align="stretch">
              <FormControl>
                <FormLabel>Bio</FormLabel>
                <Textarea
                  placeholder="example: Final-year Electrical Engineering student passionate about software development, machine learning, and web technologies"
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                />
              </FormControl>
              <FormControl>
                <FormLabel>Phone Number</FormLabel>
                <Input
                  placeholder="example: +91 9876543210"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </FormControl>
              <FormControl>
                <FormLabel>Academic Achievements & Awards</FormLabel>
                <Textarea
                  placeholder="example: Secured 1st place in the National Robotics Competition 2024, awarded Academic Excellence Award for top GPA in department"
                  value={academicAchievements}
                  onChange={(e) => setAcademicAchievements(e.target.value)}
                />
              </FormControl>
              <FormControl>
                <FormLabel>Technical Skills</FormLabel>
                <Textarea
                  placeholder="example: JavaScript, React.js, Node.js, MongoDB, Python, MATLAB"
                  value={technicalSkills}
                  onChange={(e) => setTechnicalSkills(e.target.value)}
                />
              </FormControl>
              <FormControl>
                <FormLabel>Positions of Responsibility</FormLabel>
                <Textarea
                  placeholder="example: President of Coding Club, Coordinated university-level hackathon with 200+ participants"
                  value={positionsOfResponsibility}
                  onChange={(e) => setPositionsOfResponsibility(e.target.value)}
                />
              </FormControl>
              <FormControl>
                <FormLabel>
                  Extra-Curricular Activities & Achievements
                </FormLabel>
                <Textarea
                  placeholder="example: Represented college in inter-university football championship, performed in cultural fest drama"
                  value={extraCurricular}
                  onChange={(e) => setExtraCurricular(e.target.value)}
                />
              </FormControl>
              <FormControl>
                <FormLabel>Other Information</FormLabel>

                <Textarea
                  placeholder="example: Fluent in English and Hindi, open to relocation, interest in open-source contributions"
                  value={otherInformation}
                  onChange={(e) => setOtherInformation(e.target.value)}
                />
              </FormControl>
              {/* <Text fontFamily="Baloo Bhai 2" size="sm"></Text> */}
              <FormLabel>Social Links</FormLabel>
              {socialLinks.map((link, index) => (
                <Flex key={index} gap={2}>
                  <Input
                    placeholder="Platform (e.g. LinkedIn)"
                    value={link.platform}
                    onChange={(e) =>
                      handleSocialLinkChange(index, "platform", e.target.value)
                    }
                  />
                  <Input
                    placeholder="URL"
                    value={link.url}
                    onChange={(e) =>
                      handleSocialLinkChange(index, "url", e.target.value)
                    }
                  />
                  <Button
                    w="140px"
                    colorScheme="red"
                    onClick={() => removeSocialLink(index)}
                  >
                    Remove
                  </Button>
                </Flex>
              ))}
              <Button onClick={addSocialLink} colorScheme="teal">
                Add Social Link
              </Button>
              <Button colorScheme="blue" onClick={saveResumeDetails}>
                Save Resume Details
              </Button>
            </VStack>
          </Box>
        </Box>
      )}

      {/* Project List */}
      <Box bg="white" w="100%" p={4} borderRadius="lg" borderWidth="1px">
        <Box>
          <Box
            display="flex"
            alignItems="center"
            justifyContent="space-between"
          >
            <Heading size="md" fontFamily="Baloo Bhai 2">
              Your Projects
            </Heading>
            <Button onClick={showProjectFunction}>
              {showProject === true ? "Hide" : "View"}
            </Button>
          </Box>
          <Box mt={4} display={showProject ? "block" : "none"}>
            {projects.length === 0 ? (
              <Text>No projects yet</Text>
            ) : (
              projects.map((p) => (
                <Box
                  display="flex"
                  flexDirection="column"
                  key={p._id}
                  p={3}
                  borderWidth="1px"
                  rounded="md"
                  mt={2}
                  backgroundColor="#f3f3f3ff"
                >
                  <Heading p={4} fontFamily={"Baloo Bhai 2"}>
                    {p.title}
                  </Heading>

                  <Text px={4} pb={4}>
                    {p.description}
                  </Text>
                  {p.projectUrl && (
                    <a href={p.projectUrl} target="_blank" rel="noreferrer">
                      <Button colorScheme="blue" w="100%">
                        Open Project
                      </Button>
                    </a>
                  )}
                  <Button
                    mt={2}
                    // size="sm"
                    colorScheme="red"
                    onClick={() => deleteProject(p._id)}
                  >
                    Delete Project
                  </Button>
                </Box>
              ))
            )}
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
