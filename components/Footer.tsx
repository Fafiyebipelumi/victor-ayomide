import { Button } from "./ui/Button";
import { ArrowRight, Mail, Twitter, Linkedin, Github, Instagram } from "lucide-react";

export function Footer() {
    return (
        <footer id="contact" className="border-t border-border">
            <div className="max-w-7xl mx-auto px-6 md:px-12 py-20">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                    <div>
                        <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance">
                            Let's create something <span className="text-accent">extraordinary</span> together.
                        </h2>
                        <p className="text-muted-foreground text-lg max-w-md mb-8">
                            Available for freelance and permanent opportunities. Currently based in the world, working remotely.
                        </p>
                        <Button size="lg" className="group">
                            Send a Message
                            <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
                        </Button>
                    </div>

                    <div className="flex flex-col md:items-end gap-12">
                        <div className="grid grid-cols-2 gap-12">
                            <div className="space-y-4">
                                <h4 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Social</h4>
                                <ul className="space-y-2">
                                    <li><a href="https://x.com/icon_ux" target="_blank" className="flex items-center gap-2 hover:text-accent transition-colors"><Twitter size={16} /> Twitter</a></li>
                                    <li><a href="https://www.linkedin.com/in/victor-awesu-2401273a2/" target="_blank" className="flex items-center gap-2 hover:text-accent transition-colors"><Linkedin size={16} /> LinkedIn</a></li>
                                    <li><a href="https://www.instagram.com/iconuiux" target="_blank" className="flex items-center gap-2 hover:text-accent transition-colors"><Instagram size={16} /> Instagram</a></li>
                                </ul>
                            </div>
                            <div className="space-y-4">
                                <h4 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Contact</h4>
                                <ul className="space-y-2">
                                    <li><a href="mailto:victorawesu04@gmail.com" className="flex items-center gap-2 hover:text-accent transition-colors"><Mail size={16} /> Email</a></li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="mt-20 pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
                    <p>&copy; 2026 Victor Ayomide. Built with precision and care.</p>
                    <div className="flex gap-8">
                        <a href="#" className="hover:text-foreground">Privacy Policy</a>
                        <a href="#" className="hover:text-foreground">Terms of Use</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
